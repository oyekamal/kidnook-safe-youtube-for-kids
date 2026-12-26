import { useEffect, useRef, useState } from 'react'

/* Minimal typings for the parts of the official IFrame Player API we use. */
interface YTPlayer {
  destroy(): void
  getDuration(): number
  playVideo(): void
  pauseVideo(): void
  seekTo(sec: number, allowSeekAhead: boolean): void
  getCurrentTime(): number
  getPlaylist(): string[] | null
  mute(): void
  unMute(): void
  isMuted(): boolean
}

/** Controls that live outside the player (sound, and the TV remote). Nothing is drawn on it. */
export interface PlayerHandle {
  mute(): void
  unMute(): void
  isMuted(): boolean
  play(): void
  pause(): void
  seekBy(sec: number): void
}
interface YTEvent {
  data: number
  target: YTPlayer
}
interface YTNamespace {
  Player: new (el: HTMLElement, opts: unknown) => YTPlayer
}
declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

export const PlayerState = { UNSTARTED: -1, ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 } as const

let apiPromise: Promise<YTNamespace> | null = null

/** Loads https://www.youtube.com/iframe_api once. */
function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (apiPromise) return apiPromise
  apiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prev?.()
      if (window.YT) resolve(window.YT)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.async = true
    s.onerror = () => {
      apiPromise = null
      reject(new Error('The YouTube player script could not load.'))
    }
    document.head.appendChild(s)
  })
  return apiPromise
}

/**
 * The video ids of a public or unlisted playlist, from the official player itself, so no API key is needed.
 * The player is only cued, never played. YouTube gives up to 200 ids.
 */
export async function playlistIds(list: string): Promise<string[]> {
  const YT = await loadApi()
  const host = document.createElement('div')
  host.className = 'list-reader'
  const mount = document.createElement('div')
  host.appendChild(mount)
  document.body.appendChild(host)
  let player: YTPlayer | undefined
  let timer = 0
  try {
    return await new Promise<string[]>((resolve) => {
      const giveUp = Date.now() + 15000
      player = new YT.Player(mount, {
        host: 'https://www.youtube-nocookie.com',
        width: '200',
        height: '200',
        playerVars: { listType: 'playlist', list, origin: window.location.origin },
      })
      timer = window.setInterval(() => {
        const ids = player?.getPlaylist?.()
        if (ids?.length) resolve(ids)
        else if (Date.now() > giveUp) resolve([])
      }, 200)
    })
  } finally {
    window.clearInterval(timer)
    try {
      player?.destroy()
    } catch {
      /* already gone */
    }
    host.remove()
  }
}

export interface PlayerProps {
  videoId: string
  autoplay?: boolean
  /** Fires on every player state change; `playing` is true only in the PLAYING state. */
  onState?: (state: number, playing: boolean) => void
  onEnded?: () => void
  /** YouTube error codes: 101 and 150 mean the owner blocks embedding. */
  onError?: (code: number) => void
  onDuration?: (sec: number) => void
  /** Start muted (some browsers only allow muted autoplay). */
  muted?: boolean
  /** Called when the browser blocks autoplay. */
  onAutoplayBlocked?: () => void
  /** Filled with sound controls once the player is ready. */
  handleRef?: React.MutableRefObject<PlayerHandle | null>
}

/**
 * The official embedded player (youtube-nocookie.com) through the IFrame API.
 * Nothing is ever drawn on top of it: the parent decides what sits beside or after it.
 */
export function YouTubePlayer({ videoId, autoplay = true, muted = false, onState, onEnded, onError, onDuration, onAutoplayBlocked, handleRef }: PlayerProps) {
  const box = useRef<HTMLDivElement>(null)
  const cb = useRef({ onState, onEnded, onError, onDuration, onAutoplayBlocked })
  cb.current = { onState, onEnded, onError, onDuration, onAutoplayBlocked }
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const host = box.current
    if (!host) return
    let player: YTPlayer | null = null
    let dead = false
    setLoadError('')
    loadApi()
      .then((YT) => {
        if (dead || !box.current) return
        const mount = document.createElement('div')
        box.current.appendChild(mount)
        player = new YT.Player(mount, {
          host: 'https://www.youtube-nocookie.com',
          videoId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: autoplay ? 1 : 0,
            mute: muted ? 1 : 0,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            fs: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (e: YTEvent) => {
              if (handleRef) handleRef.current = { mute: () => e.target.mute(), unMute: () => e.target.unMute(), isMuted: () => e.target.isMuted(), play: () => e.target.playVideo(), pause: () => e.target.pauseVideo(), seekBy: (s) => e.target.seekTo(Math.max(0, e.target.getCurrentTime() + s), true) }
              const d = e.target.getDuration()
              if (d > 0) cb.current.onDuration?.(d)
            },
            onStateChange: (e: YTEvent) => {
              cb.current.onState?.(e.data, e.data === PlayerState.PLAYING)
              if (e.data === PlayerState.PLAYING) {
                const d = e.target.getDuration()
                if (d > 0) cb.current.onDuration?.(d)
              }
              if (e.data === PlayerState.ENDED) cb.current.onEnded?.()
            },
            onError: (e: YTEvent) => cb.current.onError?.(e.data),
            onAutoplayBlocked: () => cb.current.onAutoplayBlocked?.(),
          },
        })
      })
      .catch((err: Error) => !dead && setLoadError(err.message))
    return () => {
      dead = true
      if (handleRef) handleRef.current = null
      cb.current.onState?.(PlayerState.PAUSED, false)
      try {
        player?.destroy()
      } catch {
        /* already gone */
      }
      host.replaceChildren()
    }
    // `muted` and `handleRef` are read when a player is created, not reactive.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId, autoplay])

  return (
    <div className="player" ref={box} data-testid="player">
      {loadError && <p className="player-error">{loadError} Check your internet connection and try again.</p>}
    </div>
  )
}
