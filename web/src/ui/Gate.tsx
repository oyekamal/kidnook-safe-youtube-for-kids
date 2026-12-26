import { useCallback, useEffect, useRef, useState } from 'react'
import { verifyPin, type PinRecord } from '../lib/pin'
import { isTv } from '../lib/native'
import { useStore } from '../lib/store'
import { LockIcon, ArrowLeftIcon } from './Icons'

const HOLD_MS = 3000
const MAX_TRIES = 5
const LOCK_SECONDS = 30

/**
 * Parent gate. Step 1: hold a button for 3 seconds (a child tapping does nothing).
 * Step 2: the 4-digit PIN. It is a full page, never drawn over the player.
 */
export function Gate({ pin, title, onUnlock, onCancel }: { pin: PinRecord; title: string; onUnlock: () => void; onCancel: () => void }) {
  // A TV remote cannot always hold a button down, so there the PIN alone guards the door.
  const [held, setHeld] = useState(isTv())
  return (
    <main className="gate">
      <div className="gate-card">
        <button className="btn btn-quiet gate-back" onClick={onCancel}>
          <ArrowLeftIcon size={20} /> Back
        </button>
        <h1>{title}</h1>
        {held ? <PinStep pin={pin} onUnlock={onUnlock} /> : <HoldStep onDone={() => setHeld(true)} />}
      </div>
    </main>
  )
}

function HoldStep({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const start = useRef<number | null>(null)
  const raf = useRef(0)

  const stop = useCallback(() => {
    start.current = null
    cancelAnimationFrame(raf.current)
    setProgress(0)
  }, [])

  const begin = useCallback(() => {
    if (start.current !== null) return
    start.current = performance.now()
    const step = () => {
      if (start.current === null) return
      const p = (performance.now() - start.current) / HOLD_MS
      if (p >= 1) {
        start.current = null
        setProgress(1)
        onDone()
        return
      }
      setProgress(p)
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }, [onDone])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const R = 54
  const C = 2 * Math.PI * R
  return (
    <>
      <p className="gate-lead">This part is for grown-ups. Press and hold the lock for 3 seconds.</p>
      <button
        className="hold"
        aria-label="Hold for 3 seconds to open the grown-ups area"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          begin()
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) begin()
        }}
        onKeyUp={(e) => (e.key === ' ' || e.key === 'Enter') && stop()}
        onBlur={stop}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg className="hold-ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r={R} className="hold-track" />
          <circle cx="60" cy="60" r={R} className="hold-fill" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} transform="rotate(-90 60 60)" />
        </svg>
        <LockIcon size={40} />
      </button>
      <p className="gate-hint" aria-live="polite">{progress > 0 ? 'Keep holding' : 'Hold the lock'}</p>
    </>
  )
}

function PinStep({ pin, onUnlock }: { pin: PinRecord; onUnlock: () => void }) {
  const [digits, setDigits] = useState('')
  const [error, setError] = useState('')
  const [tries, setTries] = useState(0)
  const [lockedUntil, setLockedUntil] = useState(0)
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!lockedUntil) return
    const t = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(t)
  }, [lockedUntil])

  const locked = lockedUntil > now
  const secondsLeft = Math.ceil((lockedUntil - now) / 1000)

  const submit = useCallback(
    async (value: string) => {
      if (await verifyPin(value, pin)) return onUnlock()
      const n = tries + 1
      setDigits('')
      if (n >= MAX_TRIES) {
        setTries(0)
        setLockedUntil(Date.now() + LOCK_SECONDS * 1000)
        setNow(Date.now())
        setError('')
      } else {
        setTries(n)
        setError('That PIN is not right. Try again.')
      }
    },
    [pin, tries, onUnlock],
  )

  const press = useCallback(
    (d: string) => {
      if (locked) return
      setError('')
      setDigits((cur) => {
        if (cur.length >= 4) return cur
        const next = cur + d
        if (next.length === 4) void submit(next)
        return next
      })
    },
    [locked, submit],
  )

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) press(e.key)
      if (e.key === 'Backspace') setDigits((c) => c.slice(0, -1))
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [press])

  return (
    <>
      <p className="gate-lead">Enter your 4-digit PIN.</p>
      <div className="pin-dots" role="img" aria-label={`${digits.length} of 4 digits entered`}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={i < digits.length ? 'pin-dot filled' : 'pin-dot'} />
        ))}
      </div>
      <p className="gate-hint" role="alert">
        {locked ? `Too many tries. Wait ${secondsLeft} seconds.` : error}
      </p>
      <PinPad onDigit={press} onBackspace={() => setDigits((c) => c.slice(0, -1))} disabled={locked} />
      <ForgotPin />
    </>
  )
}

/** The only way back in without the PIN is to erase everything, so nobody can bypass it to see the library. */
function ForgotPin() {
  const { resetAll, setApiKey } = useStore()
  const [ask, setAsk] = useState(false)
  if (!ask) return <button className="btn btn-quiet" onClick={() => setAsk(true)}>Forgot your PIN?</button>
  return (
    <div className="confirm" role="alert">
      <span>This erases the PIN, children and library on this device.</span>
      <button className="btn btn-danger" onClick={() => { resetAll(); setApiKey(''); window.location.hash = '#/' }}>Erase and start over</button>
      <button className="btn btn-quiet" onClick={() => setAsk(false)}>Cancel</button>
    </div>
  )
}

export function PinPad({ onDigit, onBackspace, disabled }: { onDigit: (d: string) => void; onBackspace: () => void; disabled?: boolean }) {
  return (
    <div className="pad">
      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
        <button key={d} className="pad-key" disabled={disabled} onClick={() => onDigit(d)}>
          {d}
        </button>
      ))}
      <span />
      <button className="pad-key" disabled={disabled} onClick={() => onDigit('0')}>
        0
      </button>
      <button className="pad-key pad-small" disabled={disabled} onClick={onBackspace} aria-label="Delete last digit">
        Delete
      </button>
    </div>
  )
}
