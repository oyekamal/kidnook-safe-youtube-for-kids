import { useCallback, useEffect, useRef, useState } from 'react'
import { YouTubePlayer, type PlayerHandle } from '../ui/YouTubePlayer'
import { ChannelAvatar } from '../ui/Avatar'
import { ArrowLeftIcon, ChevronDownIcon, ChevronUpIcon, HomeIcon, ReplayIcon, VolumeOffIcon } from '../ui/Icons'
import { EmptyShelf } from './Home'
import { FavButton } from './FavButton'
import { usePlaytime } from '../lib/usePlaytime'
import { useStore } from '../lib/store'
import { cleanTitle } from '../lib/format'
import { thumbUrl } from '../lib/youtube'
import type { Profile, Video } from '../lib/types'

/** Builds this visit's finite list: starts at the tapped Short, wraps once through the rest, cut to the per-session count. */
function buildSession(shorts: Video[], startId: string | undefined, count: number): Video[] {
  const at = Math.max(0, shorts.findIndex((v) => v.id === startId))
  return [...shorts.slice(at), ...shorts.slice(0, at)].slice(0, Math.max(1, count))
}

export function Reel({ profile, shorts, startId }: { profile: Profile; shorts: Video[]; startId?: string }) {
  const { setVideoDuration } = useStore()
  const track = usePlaytime(profile.id)
  const [session] = useState(() => buildSession(shorts, startId, profile.shortsPerSession))
  const total = session.length
  const [active, setActive] = useState(0) // slide index; `total` is the "That's all" slide
  const [ended, setEnded] = useState<string | null>(null)
  const [blocked, setBlocked] = useState<string | null>(null)
  const [round, setRound] = useState(0)
  const [muted, setMuted] = useState(false) // true once the browser forced muted autoplay
  const handle = useRef<PlayerHandle | null>(null)
  const playing = useRef(false)
  const scroller = useRef<HTMLDivElement>(null)

  const goTo = useCallback((i: number) => {
    const el = scroller.current?.children[Math.min(Math.max(i, 0), total)] as HTMLElement | undefined
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [total])

  // The slide that is at least 60% visible becomes the current one (and the only one with a live player).
  useEffect(() => {
    const root = scroller.current
    if (!root) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
      },
      { root, threshold: 0.6 },
    )
    Array.from(root.children).forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [total])

  // Leaving a slide stops the clock; a new slide starts from "not playing yet".
  useEffect(() => {
    playing.current = false
    track(false)
    setRound(0)
  }, [active, track])

  // Autoplay with sound first. If the browser has not started it after 2.5 s, fall back to muted and show Unmute.
  useEffect(() => {
    if (active >= total) return
    const t = window.setTimeout(() => {
      if (!playing.current && handle.current) {
        handle.current.mute()
        handle.current.play()
        setMuted(true)
      }
    }, 2500)
    return () => window.clearTimeout(t)
  }, [active, round, total])

  // One wheel notch or one trackpad flick = one Short, like YouTube Shorts. (Native snap alone returns small deltas to the same slide.)
  const activeRef = useRef(0)
  activeRef.current = active
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    let lock = 0
    const wheel = (e: WheelEvent) => {
      e.preventDefault()
      if (Math.abs(e.deltaY) < 4 || Date.now() < lock) return
      lock = Date.now() + 650
      goTo(activeRef.current + (e.deltaY > 0 ? 1 : -1))
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [goTo, total])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') return
      if (e.key === 'ArrowDown') { e.preventDefault(); goTo(active + 1) }
      if (e.key === 'ArrowUp') { e.preventDefault(); goTo(active - 1) }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [active, goTo])

  if (total === 0) return <EmptyShelf pid={profile.id} title="No Shorts yet" text="A grown-up chooses the Shorts that go here. Ask one to add some." />

  const unmute = () => {
    handle.current?.unMute()
    handle.current?.play()
    setMuted(false)
  }

  return (
    <div className="reel">
      <div className="reel-scroller" ref={scroller}>
        {session.map((v, i) => {
          const live = i === active
          return (
            <section className="reel-slide" data-i={i} key={v.id} aria-label={`Short ${i + 1} of ${total}`}>
              <div className="reel-main">
                <div className="reel-video">
                  <img className="reel-thumb" src={thumbUrl(v.id)} alt="" />
                  {live && blocked === v.id ? (
                    <ReelPanel title="This one can’t play here" text="The owner does not allow it outside YouTube.">
                      <button className="btn btn-primary" onClick={() => goTo(i + 1)}>Next</button>
                    </ReelPanel>
                  ) : live && ended === v.id ? (
                    <ReelPanel title="All done" text="Swipe up or press Next for another one.">
                      <button className="btn btn-primary" onClick={() => goTo(i + 1)}>{i + 1 >= total ? 'Finish' : 'Next Short'}</button>
                      <button className="btn btn-secondary" onClick={() => { setEnded(null); setRound((r) => r + 1) }}>
                        <ReplayIcon size={20} /> Watch again
                      </button>
                    </ReelPanel>
                  ) : live ? (
                    <YouTubePlayer
                      key={`${v.id}:${round}`}
                      videoId={v.id}
                      muted={muted}
                      handleRef={handle}
                      onState={(_, p) => { playing.current = p; track(p) }}
                      onEnded={() => setEnded(v.id)}
                      onAutoplayBlocked={() => { handle.current?.mute(); handle.current?.play(); setMuted(true) }}
                      onError={(c) => (c === 101 || c === 150 || c === 100 || c === 5 ? setBlocked(v.id) : undefined)}
                      onDuration={(d) => setVideoDuration(v.id, d)}
                    />
                  ) : null}
                </div>
                <div className="reel-info">
                  <ChannelAvatar name={v.channel} url={v.avatarUrl} size={36} />
                  <div className="reel-text">
                    <p className="reel-title">{cleanTitle(v.title)}</p>
                    <p className="reel-sub">{v.channel} · {i + 1} of {total}</p>
                  </div>
                </div>
              </div>
              <div className="reel-actions">
                {live && muted && !ended && !blocked ? (
                  <button type="button" className="rail-btn sound" onClick={unmute} aria-label="Turn sound on">
                    <span className="round-btn"><VolumeOffIcon size={26} /></span>
                  </button>
                ) : null}
                <FavButton profile={profile} videoId={v.id} variant="round" />
                <a className="rail-btn" href={`#/c/${profile.id}`} aria-label="Back to home">
                  <span className="round-btn"><HomeIcon size={26} /></span>
                </a>
              </div>
            </section>
          )
        })}
        <section className="reel-slide" data-i={total} aria-label="End of Shorts">
          <div className="reel-main">
            <div className="reel-video">
              <ReelPanel title="That’s all" text={`You watched ${total} ${total === 1 ? 'Short' : 'Shorts'}. Time to do something else.`}>
                <a className="btn btn-primary" href={`#/c/${profile.id}`}><ArrowLeftIcon size={20} /> Back to shelf</a>
              </ReelPanel>
            </div>
          </div>
          <div className="reel-actions">
            <a className="rail-btn" href={`#/c/${profile.id}`} aria-label="Back to home">
              <span className="round-btn"><HomeIcon size={26} /></span>
            </a>
          </div>
        </section>
      </div>

      {/* Prev/Next for people who don't swipe. Outside the video rectangle, never over the player. */}
      <div className="reel-nav">
        <button className="rail-btn" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous Short">
          <span className="round-btn"><ChevronUpIcon size={28} /></span>
        </button>
        <button className="rail-btn" onClick={() => goTo(active + 1)} disabled={active >= total} aria-label="Next Short">
          <span className="round-btn round-btn-primary"><ChevronDownIcon size={28} /></span>
        </button>
      </div>
    </div>
  )
}

function ReelPanel({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="stage-panel reel-panel">
      <img src="./mascot/waving.png" alt="" width={112} height={112} />
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="stage-actions">{children}</div>
    </div>
  )
}
