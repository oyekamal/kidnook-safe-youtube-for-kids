import { useEffect, useRef, useState } from 'react'
import { blendRound, canJoin, CONSONANTS, sameSounds, VOWELS, wordFor, WORDS, type BlendQ } from './blendLogic'
import { Pic, useAlive, useQuestions, yes } from './Games'
import type { GameProps } from './GameScreen'
import { playTiles, stopSounds } from './sounds'
import { pause, say } from './voice'

const SLOTS = 4
/** Speaks each sound on its own, then slides them together. `onAt`: which tile is sounding; -2 means all of them. */
async function blendAloud(tiles: string[], onAt: (i: number) => void, still: () => boolean) {
  if (tiles.length > 1) {
    for (const [i, t] of tiles.entries()) {
      onAt(i)
      await playTiles([t])
      await pause(180)
      if (!still()) return
    }
  }
  if (canJoin(tiles)) {
    onAt(-2)
    await playTiles(tiles)
    await pause(250)
  }
  if (still()) onAt(-1)
}

const Tile = ({ t, onClick, disabled, lit, label }: { t: string; onClick: () => void; disabled?: boolean; lit?: boolean; label?: string }) => (
  <button className={`tile ${VOWELS.includes(t) || t === 'ey' || t === 'oe' ? 'vowel' : ''} ${lit ? 'lit' : ''}`} aria-label={label ?? `Sound ${t}`} disabled={disabled} onClick={onClick}>{t}</button>
)

export function Blend(props: GameProps) {
  const [free, setFree] = useState(false)
  useEffect(() => stopSounds, [])
  return (
    <>
      <div className="seg blend-mode" role="group" aria-label="Way to play">
        <button className={free ? 'seg-btn' : 'seg-btn active'} aria-pressed={!free} onClick={() => setFree(false)}>Make the word</button>
        <button className={free ? 'seg-btn active' : 'seg-btn'} aria-pressed={free} onClick={() => setFree(true)}>Mix freely</button>
      </div>
      {free ? <Mix {...props} /> : <MakeWord {...props} />}
    </>
  )
}

/** Hear a word made from its sounds, then rebuild it. A wrong try plays what was built, so the ear finds the mistake. */
function MakeWord(props: GameProps) {
  const { level, ask } = props
  const [round] = useState(() => blendRound(level, Math.random))
  const { q, wrong, solved, solve } = useQuestions<BlendQ>(round.length, (i) => round[i], props)
  const alive = useAlive()
  const [used, setUsed] = useState<number[]>([]) // places in the tray, in slot order
  const [at, setAt] = useState(-1)
  const [busy, setBusy] = useState(false)
  const turn = useRef(0)
  const tiles = used.map((k) => q.tray[k])

  useEffect(() => {
    setUsed([])
    setAt(-1)
    const mine = ++turn.current
    const still = () => alive.current && turn.current === mine
    ask(async () => {
      if ((await say(['blend_ask'])) && still()) await playTiles(q.tiles)
    })
    return () => { turn.current++ }
  }, [q, ask, alive])

  const add = async (k: number) => {
    const now = [...used, k]
    setUsed(now)
    const built = now.map((n) => q.tray[n])
    if (now.length < q.tiles.length) return playTiles([q.tray[k]])
    const mine = turn.current
    const still = () => alive.current && turn.current === mine
    setBusy(true)
    await playTiles([q.tray[k]])
    await pause(250)
    if (!still()) return
    if (sameSounds(built, q.tiles)) {
      void solve((async () => {
        await blendAloud(built, setAt, still)
        if (still()) await say([yes()])
        setBusy(false)
      })())
      return
    }
    wrong(built.join(''))
    if (await say(['blend_says'])) await blendAloud(built, setAt, still)
    if (!still()) return
    // Keep the sounds that were right from the start of the word; the rest go back to the tray.
    const ok = built.findIndex((t, n) => !sameSounds([t], [q.tiles[n]]))
    setUsed(now.slice(0, ok))
    setBusy(false)
    await pause(300)
    if (still() && (await say(['blend_ask'])) && still()) await playTiles(q.tiles)
  }
  return (
    <>
      <h2 className="game-ask">Which sounds make this word?</h2>
      <button className="target" aria-label="Hear the word" disabled={busy || solved} onClick={() => playTiles(q.tiles)}><Pic name={q.word} /></button>
      <div className={`slots ${at === -2 ? 'joined' : ''}`}>
        {q.tiles.map((_, n) => tiles[n] ? (
          <Tile key={n} t={tiles[n]} lit={at === n || at === -2} label={`Take back ${tiles[n]}`} disabled={busy || solved} onClick={() => setUsed(used.slice(0, n))} />
        ) : <span key={n} className="slot" />)}
      </div>
      <div className="game-row tray">
        {q.tray.map((t, k) => <Tile key={`${q.word}${k}`} t={t} disabled={busy || solved || used.includes(k)} onClick={() => add(k)} />)}
      </div>
    </>
  )
}

/** Any sounds, in any order: hear what they make together. */
function Mix({ ask, step }: GameProps) {
  const alive = useAlive()
  const [tiles, setTiles] = useState<string[]>([])
  const [at, setAt] = useState(-1)
  const [busy, setBusy] = useState(false)
  const [found, setFound] = useState<string>()
  const latest = useRef(tiles)
  latest.current = tiles
  useEffect(() => {
    step(0, 0)
    ask(() => (latest.current.length ? blendAloud(latest.current, setAt, () => alive.current) : say(['blend_free'])))
  }, [ask, step, alive])
  const change = (next: string[]) => { setTiles(next); setFound(undefined) }
  const blend = async () => {
    setBusy(true)
    await blendAloud(tiles, setAt, () => alive.current)
    const word = wordFor(tiles)
    if (alive.current && word) { setFound(word); await say(['blend_found']) }
    if (alive.current) setBusy(false)
  }
  const group = (list: string[]) => list.map((t) => <Tile key={t} t={t} disabled={busy || tiles.length === SLOTS} onClick={() => { change([...tiles, t]); void playTiles([t]) }} />)
  return (
    <>
      <h2 className="game-ask">Choose sounds, then blend them</h2>
      <div className="mix-top">
        <div className={`slots ${at === -2 ? 'joined' : ''}`}>
          {Array.from({ length: SLOTS }, (_, n) => tiles[n] ? (
            <Tile key={n} t={tiles[n]} lit={at === n || at === -2} label={`Take out ${tiles[n]}`} disabled={busy} onClick={() => change(tiles.filter((_, k) => k !== n))} />
          ) : <span key={n} className="slot" />)}
        </div>
        {found && WORDS[found] && <span className="found"><Pic name={found} /></span>}
        <button className="btn btn-primary game-go" disabled={!tiles.length || busy} onClick={blend}>Blend</button>
      </div>
      <div className="mix-tray">
        <div className="tray">{group(VOWELS)}</div>
        <div className="tray">{group(CONSONANTS)}</div>
      </div>
    </>
  )
}
