import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ProfileAvatar } from '../ui/Avatar'
import { basketFor, BASKETS, feedQ, pathBoard, patternQ, pick, sortRound, SORT_ITEMS, spin, startQ, type FeedQ, type PatternQ, type StartQ, type Thing } from './logic'
import type { GameProps } from './GameScreen'
import { pause, say } from './voice'

const rnd = Math.random
const QUESTIONS = 5
export const yes = () => pick(rnd, ['yes1', 'yes2', 'yes3'])
export const Pic = ({ name }: { name: string }) => <img src={`./games/pic/${name}.svg`} alt={name} draggable={false} />

/** True until the game is left, so nothing goes on after that. */
export function useAlive() {
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => { alive.current = false }
  }, [])
  return alive
}

/** Runs a fixed number of questions. A question counts as right when it was answered without a wrong try. */
export function useQuestions<Q>(total: number, make: (i: number, last?: Q) => Q, { step, finish }: GameProps) {
  const alive = useAlive()
  const [i, setI] = useState(0)
  const [q, setQ] = useState<Q>(() => make(0))
  const [tried, setTried] = useState<unknown[]>([])
  const [solved, setSolved] = useState(false)
  const right = useRef(0)
  useEffect(() => step(i + (solved ? 1 : 0), total), [i, solved, total, step])
  const solve = async (after: Promise<unknown>) => {
    if (!tried.length) right.current++
    setSolved(true)
    await after
    await pause(700)
    if (!alive.current) return
    if (i + 1 === total) return finish(right.current, total)
    setQ(make(i + 1, q))
    setTried([])
    setSolved(false)
    setI(i + 1)
  }
  return { i, q, tried, wrong: (x: unknown) => setTried((t) => [...t, x]), solved, solve }
}

const Ask = ({ children }: { children: ReactNode }) => <h2 className="game-ask">{children}</h2>

/* ---------- Number path ---------- */
export function NumberPath({ level, profile, ask, step, finish }: GameProps) {
  const alive = useAlive()
  const [{ from, maxSpin }] = useState(() => pathBoard(level, rnd))
  const [at, setAt] = useState(0)
  const [togo, setTogo] = useState(0)
  const [steps, setSteps] = useState(0)
  const [help, setHelp] = useState(false)
  const slips = useRef(0)
  useEffect(() => ask(() => say(['path_spin'])), [ask])
  useEffect(() => step(at, 9), [at, step])

  const roll = () => {
    const n = spin(9 - at, maxSpin, rnd)
    setTogo(n)
    setSteps(n)
    ask(() => say([`n${n}`, 'path_next']))
  }
  const tap = async (i: number) => {
    if (i !== at + 1) {
      slips.current++
      setHelp(true)
      return void say([`n${from + at}`, 'path_next'])
    }
    setAt(i)
    setHelp(false)
    setTogo(togo - 1)
    const said = say([`n${from + i}`])
    if (i < 9) {
      if (togo === 1) ask(() => said.then((ok) => ok && say(['path_spin'])))
      return
    }
    await said
    if (alive.current) await say(['path_done'])
    if (alive.current) finish(Math.max(0, 9 - slips.current), 9)
  }
  return (
    <>
      <Ask>{togo ? 'What number comes next?' : at === 9 ? 'You made it to the end' : 'Tap to see how many steps'}</Ask>
      <ol className="path">
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i}>
            <button className={['path-sq', i <= at && 'been', i === at && 'here', help && i === at + 1 && 'hint'].filter(Boolean).join(' ')} disabled={!togo || i <= at} onClick={() => tap(i)}>
              {i === at && <span className="pawn"><ProfileAvatar name="" color={profile.color} size={44} /></span>}
              {from + i}
            </button>
          </li>
        ))}
      </ol>
      {togo > 0 ? (
        <p className="path-steps" aria-label={`${togo} ${togo === 1 ? 'step' : 'steps'} to go`}>
          <b>{steps}</b>
          {Array.from({ length: steps }, (_, i) => <i key={i} className={i < steps - togo ? 'gone' : ''} />)}
        </p>
      ) : (
        <button className="btn btn-primary game-go" disabled={at === 9} onClick={roll}>How many steps?</button>
      )}
    </>
  )
}

/* ---------- Feed Nook ---------- */
export function Feed(props: GameProps) {
  const { level, ask } = props
  const { i, q, tried, wrong, solved, solve } = useQuestions<FeedQ>(QUESTIONS, (_, last) => feedQ(level, rnd, last && (last.kind === 'give' ? last.n : last.have)), props)
  const [given, setGiven] = useState(0)
  const [lit, setLit] = useState(-1)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    setGiven(0)
    ask(() => say([q.kind === 'give' ? `give_${q.n}` : 'ten_ask']))
  }, [q, ask])

  const numbers = (n: number) => Array.from({ length: n }, (_, k) => `n${k + 1}`)
  if (q.kind === 'give') {
    const check = async () => {
      if (given === q.n) return solve(say([`n${given}`, yes()]))
      wrong(given)
      // Count what is on the plate together, then hear the number again.
      setBusy(true)
      if (await say(numbers(given), setLit)) await say([`give_${q.n}`])
      setLit(-1)
      setBusy(false)
    }
    return (
      <>
        <Ask>Give Nook <b>{q.n}</b></Ask>
        <div className="feed">
          <img className="feed-nook" src="./mascot/waving.png" alt="" width={160} height={160} />
          <button className="plate" aria-label={`${given} on the plate. Tap to take one back`} disabled={!given || solved || busy} onClick={() => { setGiven(given - 1); if (given > 1) void say([`n${given - 1}`]) }}>
            {Array.from({ length: given }, (_, k) => <span key={k} className={k === lit ? 'berry lit' : 'berry'}><Pic name="strawberry" /></span>)}
          </button>
        </div>
        <div className="game-row">
          <button className="pick" aria-label="Give one strawberry" disabled={given >= 12 || solved || busy} onClick={() => { setGiven(given + 1); void say([`n${given + 1}`]) }}><Pic name="strawberry" /></button>
          <button className="btn btn-primary game-go" disabled={!given || solved || busy} onClick={check}>Done</button>
        </div>
      </>
    )
  }
  const answer = 10 - q.have
  const choose = (n: number) => {
    if (n === answer) return solve(say([`n${n}`, yes()]))
    wrong(n)
    void say(['ten_ask'])
  }
  return (
    <>
      <Ask>How many more to make <b>10</b>?</Ask>
      <div className="tenframe" role="img" aria-label={`${q.have} strawberries in a box for ten`}>
        {Array.from({ length: 10 }, (_, k) => (
          <span key={k} className={k >= q.have && tried.length ? 'cell count' : 'cell'}>
            {k < q.have || solved ? <Pic name="strawberry" /> : tried.length ? k - q.have + 1 : ''}
          </span>
        ))}
      </div>
      <div className="game-row" key={i}>
        {q.options.map((n) => <button key={n} className="pick num" disabled={solved || tried.includes(n)} onClick={() => choose(n)}>{n}</button>)}
      </div>
    </>
  )
}

/* ---------- What comes next? ---------- */
export function Pattern(props: GameProps) {
  const { level, ask } = props
  const { i, q, tried, wrong, solved, solve } = useQuestions<PatternQ>(QUESTIONS, () => patternQ(level, rnd), props)
  const [lit, setLit] = useState(-1)
  const names = q.row.map((x) => `w_${x}`)
  useEffect(() => ask(() => say(['pattern_ask'])), [q, ask])
  const read = async (all: string[]) => { await say(all, setLit); setLit(-1) }
  const choose = (x: string) => {
    if (x === q.row[q.gap]) return solve(read(names).then(() => say([yes()])))
    wrong(x)
    void read([...names.slice(0, q.gap), 'pattern_ask'])
  }
  return (
    <>
      <Ask>What comes next?</Ask>
      <div className="pattern">
        {q.row.map((x, k) => <span key={k} className={['bead', k === lit && 'lit', k === q.gap && !solved && 'gap'].filter(Boolean).join(' ')}>{k === q.gap && !solved ? '?' : <Pic name={x} />}</span>)}
      </div>
      <div className="game-row" key={i}>
        {q.options.map((x) => <button key={x} className="pick" disabled={solved || tried.includes(x)} onClick={() => choose(x)}><Pic name={x} /></button>)}
      </div>
    </>
  )
}

/* ---------- Sort it ---------- */
const Token = ({ colour, shape }: Thing) => (
  <svg viewBox="0 0 64 64" role="img" aria-label={`${colour} ${shape}`} className={`token ${colour}`}>
    <path d={shape === 'star' ? 'M32 5l8.2 17.4 19 2.5-13.9 13.2 3.5 18.9L32 47.8 15.2 57l3.5-18.9L4.8 24.9l19-2.5z' : 'M32 57S6 41.5 6 23.5A14 14 0 0 1 32 16a14 14 0 0 1 26 7.5C58 41.5 32 57 32 57z'} />
  </svg>
)
export function SortIt(props: GameProps) {
  const { level, ask } = props
  const [round] = useState(() => sortRound(level, rnd))
  const { i, tried, wrong, solved, solve } = useQuestions<number>(SORT_ITEMS, (k) => k, props)
  const { rule, thing } = round[i]
  const changed = i > 0 && round[i - 1].rule !== rule
  useEffect(() => {
    if (i === 0 || changed) ask(() => say([...(changed ? ['sort_change'] : []), `sort_${rule}`]))
  }, [i, rule, changed, ask])
  const choose = (b: number) => {
    if (b === basketFor(rule, thing)) return solve(pause(150))
    wrong(b)
    void say([`sort_${rule}`, `is_${thing[rule]}`])
  }
  return (
    <>
      <Ask>Sort by <b className="rule" key={`${rule}${i}`}>{rule}</b></Ask>
      <div className="sort-item" key={i}>{!solved && <Token {...thing} />}</div>
      <div className="game-row baskets">
        {BASKETS.map((b, k) => (
          <button key={k} className="basket" aria-label={`Basket with the ${b.colour} ${b.shape}`} disabled={solved || tried.includes(k)} onClick={() => choose(k)}><Token {...b} /></button>
        ))}
      </div>
    </>
  )
}

/* ---------- Same start ---------- */
export function SameStart(props: GameProps) {
  const { level, ask } = props
  const used = useRef<string[]>([])
  const { i, q, tried, wrong, solved, solve } = useQuestions<StartQ>(QUESTIONS, (_, last) => {
    if (last) used.current.push(last.sound)
    return startQ(level, rnd, used.current)
  }, props)
  const [lit, setLit] = useState(-1)
  useEffect(() => ask(async () => {
    await say([`like_${q.target}`, ...q.options.map((o) => `w_${o}`)], (k) => setLit(k - 1))
    setLit(-1)
  }), [q, ask])
  const choose = (x: string) => {
    if (x === q.answer) return solve(say([`w_${q.target}`, `w_${x}`, yes()]))
    wrong(x)
    void say([`w_${q.target}`, `w_${x}`, `like_${q.target}`])
  }
  return (
    <>
      <Ask>Which one starts like <b>{q.target}</b>?</Ask>
      <div className="target"><Pic name={q.target} /></div>
      <div className="game-row" key={i}>
        {q.options.map((x, k) => <button key={x} className={lit === k ? 'pick lit' : 'pick'} disabled={solved || tried.includes(x)} onClick={() => choose(x)}><Pic name={x} /></button>)}
      </div>
    </>
  )
}

/* ---------- Slow breaths ---------- */
const BREATHS = 4
export function Breathe({ ask, step, finish }: GameProps) {
  const alive = useAlive()
  const [phase, setPhase] = useState<'ready' | 'in' | 'out' | 'end'>('ready')
  useEffect(() => {
    step(0, BREATHS)
    ask(() => say(['breathe_start']))
  }, [ask, step])
  const start = async () => {
    for (let n = 0; n < BREATHS; n++) {
      setPhase('in')
      ask(() => say(['breathe_in']))
      await pause(4000)
      if (!alive.current) return
      setPhase('out')
      ask(() => say(['breathe_out']))
      await pause(5000)
      if (!alive.current) return
      step(n + 1, BREATHS)
    }
    setPhase('end')
    ask(() => say(['breathe_end']))
  }
  const text = { ready: 'Let’s take four slow breaths', in: 'Smell the flower', out: 'Blow out the candle', end: 'How does your body feel now?' }[phase]
  return (
    <>
      <Ask>{text}</Ask>
      <div className={`breath ${phase}`} aria-hidden="true">
        <span className="ring" />
        <Pic name={phase === 'out' ? 'candle' : 'tulip'} />
      </div>
      {phase === 'ready' && <button className="btn btn-primary game-go" onClick={start}>Start</button>}
      {phase === 'end' && <button className="btn btn-primary game-go" onClick={() => finish(3, 5)}>Finish</button>}
    </>
  )
}
