import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { useStore } from '../lib/store'
import { usePlaytime } from '../lib/usePlaytime'
import type { Profile } from '../lib/types'
import { ArrowLeftIcon, ReplayIcon, VolumeOffIcon, VolumeOnIcon } from '../ui/Icons'
import { nextLevel, startLevel, type GameId } from './logic'
import { hush, isMuted, say, setMuted } from './voice'
import { Breathe, Feed, NumberPath, Pattern, SameStart, SortIt } from './Games'
import { Blend } from './Blend'

export interface GameProps {
  level: number
  profile: Profile
  /** Says the question and remembers it for the "hear it again" button. */
  ask: (again: () => unknown) => void
  step: (done: number, total: number) => void
  finish: (right: number, total: number) => void
}

export interface GameInfo { id: GameId; title: string; learn: string; tip: string; play: ComponentType<GameProps> }
export const GAMES: GameInfo[] = [
  { id: 'blend', title: 'Blend the sounds', learn: 'Join sounds into words', tip: 'Say a word slowly, like “c, a, t”, and let your child guess it.', play: Blend },
  { id: 'start', title: 'Same start', learn: 'Hear the first sound', tip: 'Look around the room together for things that start like your child’s name.', play: SameStart },
  { id: 'path', title: 'Number path', learn: 'Count on from a number', tip: 'Climb some stairs together and count on from any number, not only from one.', play: NumberPath },
  { id: 'feed', title: 'Feed Nook', learn: 'Count out an amount', tip: 'Ask your child to bring you exactly four spoons, then count them together.', play: Feed },
  { id: 'pattern', title: 'What comes next?', learn: 'Find the pattern', tip: 'Make a pattern with socks or spoons and ask what comes next.', play: Pattern },
  { id: 'sort', title: 'Sort it', learn: 'Follow a rule, then switch', tip: 'Sort the washing by colour, then again by who it belongs to.', play: SortIt },
  { id: 'breathe', title: 'Slow breaths', learn: 'Calm your body', tip: 'Do this one together before bed, or when a day feels big.', play: Breathe },
]

export function GamesMenu({ profile }: { profile: Profile }) {
  return (
    <>
      <h1 className="page-title">Games</h1>
      <ul className="games-grid">
        {GAMES.map((g) => (
          <li key={g.id}>
            <a className="game-card" href={`#/c/${profile.id}/games/${g.id}`}>
              <img src={`./games/cover/${g.id}.webp`} alt="" width={640} height={480} />
              <span className="game-name">{g.title}</span>
              <span className="game-learn">{g.learn}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

const IDLE_MS = 60_000

/** One game, full screen: back, sound, the question again, progress, and a calm end. No score, clock or losing. */
export function GameScreen({ profile, game }: { profile: Profile; game: GameInfo }) {
  const { updateProfile } = useStore()
  const setPlaying = usePlaytime(profile.id)
  const [round, setRound] = useState(0)
  const [level, setLevel] = useState(() => profile.levels?.[game.id] ?? startLevel(profile.age))
  const [progress, setProgress] = useState<[number, number]>([0, 0])
  const [ended, setEnded] = useState(false)
  const [muted, setMute] = useState(isMuted)
  const again = useRef<() => unknown>(() => undefined)

  // Game time counts toward the daily limit, but a tablet left lying on the sofa does not.
  useEffect(() => {
    let idle = 0
    const active = () => {
      window.clearTimeout(idle)
      setPlaying(!document.hidden)
      idle = window.setTimeout(() => setPlaying(false), IDLE_MS)
    }
    const hidden = () => {
      if (!document.hidden) return active()
      hush()
      setPlaying(false)
    }
    active()
    window.addEventListener('pointerdown', active)
    window.addEventListener('keydown', active)
    document.addEventListener('visibilitychange', hidden)
    return () => {
      window.clearTimeout(idle)
      window.removeEventListener('pointerdown', active)
      window.removeEventListener('keydown', active)
      document.removeEventListener('visibilitychange', hidden)
      setPlaying(false)
      hush()
    }
  }, [setPlaying])

  const ask = useCallback((fn: () => unknown) => {
    again.current = fn
    fn()
  }, [])
  const step = useCallback((done: number, total: number) => setProgress([done, total]), [])
  const finish = (right: number, total: number) => {
    const next = nextLevel(level, right, total)
    updateProfile(profile.id, { levels: { ...profile.levels, [game.id]: next } })
    setLevel(next)
    setEnded(true)
    void say(['done'])
  }
  const Play = game.play
  return (
    <div className="game" data-game={game.id}>
      <header className="game-bar">
        <a className="icon-btn" href={`#/c/${profile.id}/games`} aria-label="Back to games"><ArrowLeftIcon /></a>
        <h1>{game.title}</h1>
        {!ended && progress[1] > 0 && (
          <span className="game-dots" role="img" aria-label={`${progress[0]} of ${progress[1]} done`}>
            {Array.from({ length: progress[1] }, (_, i) => <i key={i} className={i < progress[0] ? 'on' : ''} />)}
          </span>
        )}
        {!ended && <button className="icon-btn" onClick={() => again.current()} aria-label="Hear it again"><ReplayIcon /></button>}
        <button className="icon-btn" aria-pressed={muted} onClick={() => { setMuted(!muted); setMute(!muted) }} aria-label="Voice off">
          {muted ? <VolumeOffIcon /> : <VolumeOnIcon />}
        </button>
      </header>
      <main className="game-main" id="main">
        {ended ? (
          <section className="game-end">
            <img src={`./games/cover/${game.id}.webp`} alt="" width={640} height={480} />
            <h2>All done</h2>
            <div className="stage-actions">
              <button className="btn btn-primary" onClick={() => { setEnded(false); setProgress([0, 0]); setRound(round + 1) }}>Play again</button>
              <a className="btn btn-secondary" href={`#/c/${profile.id}/games`}>More games</a>
            </div>
            <p className="game-tip"><strong>For grown-ups</strong> {game.tip}</p>
          </section>
        ) : (
          <Play key={round} level={level} profile={profile} ask={ask} step={step} finish={finish} />
        )}
      </main>
    </div>
  )
}
