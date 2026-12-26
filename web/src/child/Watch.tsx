import { useEffect, useMemo, useRef, useState } from 'react'
import { LocalPlayer } from './LocalPlayer'
import { YouTubePlayer, type PlayerHandle } from '../ui/YouTubePlayer'
import { ChannelAvatar } from '../ui/Avatar'
import { ReplayIcon, ArrowLeftIcon, FlagIcon } from '../ui/Icons'
import { FavButton } from './FavButton'
import { VideoCard } from './Cards'
import { EmptyShelf } from './Home'
import { usePlaytime } from '../lib/usePlaytime'
import { useStore } from '../lib/store'
import { cleanTitle, formatDuration, shortDate } from '../lib/format'
import { go, watchPath } from '../lib/router'
import { isTv, useNative } from '../lib/native'
import type { Profile, Video } from '../lib/types'

const COUNTDOWN = 5

export function Watch({ profile, video, long, full: wantFull }: { profile: Profile; video?: Video; long: Video[]; full: boolean }) {
  const { state, setVideoDuration } = useStore()
  const track = usePlaytime(profile.id)
  const [ended, setEnded] = useState(false)
  const [round, setRound] = useState(0) // bumped by "Watch again" to remount the player
  const [blocked, setBlocked] = useState(false)
  const { tv } = useNative()
  const full = tv && wantFull
  const handle = useRef<PlayerHandle | null>(null)
  const playing = useRef(false)

  useEffect(() => {
    setEnded(false)
    setBlocked(false)
    setRound(0)
    window.scrollTo(0, 0) // a video picked from "More from your shelf" must start in view
  }, [video?.id])

  // The TV remote while the video fills the screen: OK pauses, left and right skip. Back leaves (it is a normal page step).
  useEffect(() => {
    if (!tv) return
    const onKey = (e: KeyboardEvent) => {
      const h = handle.current
      if (!h || ended || blocked) return
      const toggle = () => (playing.current ? h.pause() : h.play())
      if (e.key === 'MediaPlayPause') toggle()
      else if (!full || e.repeat) return
      else if (e.key === 'Enter' || e.key === ' ') toggle()
      else if (e.key === 'ArrowLeft') h.seekBy(-10)
      else if (e.key === 'ArrowRight') h.seekBy(10)
      else return
      e.preventDefault()
      e.stopPropagation()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [tv, full, ended, blocked])

  const upNext = useMemo(() => {
    if (!video) return []
    const others = long.filter((v) => v.id !== video.id)
    return [...others.filter((v) => v.channelKey === video.channelKey), ...others.filter((v) => v.channelKey !== video.channelKey)]
  }, [long, video])

  if (!video) return <EmptyShelf pid={profile.id} title="That video is not on your shelf" text="Go back home to pick something to watch." />
  const next = upNext[0]
  const Player = video.local ? LocalPlayer : YouTubePlayer
  const addedAt = Math.min(...state.sources.filter((x) => x.profileIds.includes(profile.id) && x.videoIds.includes(video.id)).map((x) => x.addedAt))
  const added = Number.isFinite(addedAt) ? shortDate(addedAt) : ''

  return (
    <div className="watch">
      <section className="watch-main" aria-label="Video">
        <div className={`stage${blocked || ended ? ' has-panel' : ''}${full ? ' full' : ''}`}>
          {blocked ? (
            <StagePanel title="This one can’t play here" text={video.local ? 'This phone cannot play this kind of file.' : 'The video’s owner does not allow it outside YouTube.'}>
              <a className="btn btn-primary" href={`#/c/${profile.id}`}>Pick another</a>
            </StagePanel>
          ) : ended ? (
            <EndPanel
              pid={profile.id}
              next={profile.autoplayNext ? next : undefined}
              onAgain={() => {
                setEnded(false)
                setRound((r) => r + 1)
              }}
            />
          ) : (
            <Player
              key={`${video.id}:${round}`}
              videoId={video.id}
              handleRef={handle}
              onState={(_, p) => { playing.current = p; track(p) }}
              onEnded={() => setEnded(true)}
              onError={(code) => (code === 101 || code === 150 || code === 100 || code === 5 ? setBlocked(true) : undefined)}
              onDuration={(d) => setVideoDuration(video.id, d)}
            />
          )}
        </div>
        {tv && !blocked && !ended && (
          <div className="tv-controls" role="group" aria-label="Video controls">
            <button className="btn btn-primary" onClick={() => go(`/c/${profile.id}/watch/${video.id}?full=1`)}>Full screen</button>
            <button className="btn btn-secondary" onClick={() => (playing.current ? handle.current?.pause() : handle.current?.play())}>Play or pause</button>
            <button className="btn btn-secondary" onClick={() => handle.current?.seekBy(-10)}>Back 10 s</button>
            <button className="btn btn-secondary" onClick={() => handle.current?.seekBy(10)}>Forward 10 s</button>
          </div>
        )}
        <h1 className="watch-title">{cleanTitle(video.title)}</h1>
        <div className="watch-bar">
          <a className="watch-channel" href={`#/c/${profile.id}/channel/${encodeURIComponent(video.channelKey)}`}>
            <ChannelAvatar name={video.channel} url={video.avatarUrl} size={44} />
            <span>
              <strong>{video.channel}</strong>
              {video.handle && <small>{video.handle}</small>}
            </span>
          </a>
          <div className="watch-actions">
            <FavButton profile={profile} videoId={video.id} />
            <a className="btn btn-quiet" href={`#/gate/parent/${profile.id}`}>
              <FlagIcon size={20} /> Report or remove
            </a>
          </div>
        </div>
        <div className="desc">
          <p className="desc-title">{video.channel}</p>
          {video.durationSec ? <p className="desc-meta">Length {formatDuration(video.durationSec)}</p> : null}
          {added && <p className="desc-meta">Added by your grown-up on {added}</p>}
        </div>
      </section>
      <aside className="watch-side" aria-label="More from your shelf">
        <h2>More from your shelf</h2>
        {upNext.length === 0 && <p className="muted">That is the only video on the shelf for now.</p>}
        {upNext.slice(0, 12).map((v) => (
          <VideoCard key={v.id} video={v} pid={profile.id} compact />
        ))}
      </aside>
    </div>
  )
}

function StagePanel({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <div className="stage-panel">
      <img src="./mascot/waving.png" alt="" width={112} height={112} />
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      <div className="stage-actions">{children}</div>
    </div>
  )
}

/** Shown where the player was, once it has ended. It replaces the player; it is never drawn over it. */
function EndPanel({ pid, next, onAgain }: { pid: string; next?: Video; onAgain: () => void }) {
  const [left, setLeft] = useState(COUNTDOWN)
  const [stopped, setStopped] = useState(false)
  useEffect(() => {
    if (!next || stopped) return
    if (left <= 0) {
      go(watchPath(pid, next.id), isTv())
      return
    }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000)
    return () => clearTimeout(t)
  }, [left, next, stopped, pid])

  const counting = !!next && !stopped
  return (
    <StagePanel title="All done" text={counting ? `Next video in ${left}` : 'That was the whole video.'}>
      <button className="btn btn-primary" onClick={onAgain}>
        <ReplayIcon size={20} /> Watch again
      </button>
      <a className="btn btn-secondary" href={`#/c/${pid}`}>
        <ArrowLeftIcon size={20} /> Pick another
      </a>
      {counting && (
        <button className="btn btn-secondary" onClick={() => setStopped(true)}>
          Stop countdown
        </button>
      )}
    </StagePanel>
  )
}
