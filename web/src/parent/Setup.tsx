import { useState } from 'react'
import { Logo } from '../ui/Logo'
import { PinPad } from '../ui/Gate'
import { ProfileAvatar } from '../ui/Avatar'
import { PlusIcon, SearchIcon, TrashIcon } from '../ui/Icons'
import { Field, Segmented } from './widgets'
import { useStore } from '../lib/store'
import { go } from '../lib/router'
import { AVATAR_COLORS, MAX_PROFILES, type AgeBand } from '../lib/types'

export function Setup({ onUnlock }: { onUnlock: () => void }) {
  const { state, setPin, addProfile, removeProfile, loadDemo } = useStore()
  const [step, setStep] = useState<1 | 2 | 3>(state.pin ? (state.profiles.length ? 3 : 2) : 1)
  return (
    <main className="setup">
      <Logo size={36} />
      <ol className="steps" aria-label="Setup steps">
        {['Make a PIN', 'Add children', 'Add videos'].map((t, i) => (
          <li key={t} className={step === i + 1 ? 'step active' : step > i + 1 ? 'step done' : 'step'} aria-current={step === i + 1 ? 'step' : undefined}>
            <span className="step-n">{i + 1}</span>
            {t}
          </li>
        ))}
      </ol>
      <section className="card setup-card">
        {step === 1 && <PinStep onDone={async (pin) => { await setPin(pin); setStep(2) }} />}
        {step === 2 && <ChildrenStep profiles={state.profiles} add={addProfile} remove={removeProfile} onNext={() => setStep(3)} />}
        {step === 3 && (
          <>
            <h1>Choose what your children can watch</h1>
            <p className="lead">Only what you add will ever show up. Pick from channels we checked by hand, or paste your own links.</p>
            <div className="stack">
              <button className="btn btn-primary" onClick={() => {
                  onUnlock()
                  go('/parent/add')
                }}>
                <SearchIcon size={20} /> Pick from trusted channels
              </button>
              <button
                className="btn btn-quiet"
                onClick={() => {
                  onUnlock()
                  loadDemo()
                  go('/parent/library')
                }}
              >
                Try with sample videos
              </button>
              <p className="hint">The sample set is two vetted channels per topic. It also switches Shorts on, so you can see the reel.</p>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

function PinStep({ onDone }: { onDone: (pin: string) => Promise<void> }) {
  const [first, setFirst] = useState('')
  const [digits, setDigits] = useState('')
  const [error, setError] = useState('')
  const confirming = first.length === 4

  const press = (d: string) => {
    setError('')
    const next = (digits + d).slice(0, 4)
    setDigits(next)
    if (next.length < 4) return
    if (!confirming) {
      setFirst(next)
      setDigits('')
    } else if (next === first) {
      void onDone(next)
    } else {
      setError('Those two PINs are different. Start again.')
      setFirst('')
      setDigits('')
    }
  }

  return (
    <>
      <h1>{confirming ? 'Enter the PIN again' : 'Make a 4-digit PIN'}</h1>
      <p className="lead">
        {confirming ? 'Type the same four digits to confirm.' : 'You will use it to open the grown-ups area. It stays on this device and is stored scrambled, never as plain digits.'}
      </p>
      <div className="pin-dots" role="img" aria-label={`${digits.length} of 4 digits entered`}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={i < digits.length ? 'pin-dot filled' : 'pin-dot'} />
        ))}
      </div>
      <p className="gate-hint" role="alert">{error}</p>
      <PinPad onDigit={press} onBackspace={() => setDigits((c) => c.slice(0, -1))} />
    </>
  )
}

function ChildrenStep({ profiles, add, remove, onNext }: { profiles: ReturnType<typeof useStore>['state']['profiles']; add: ReturnType<typeof useStore>['addProfile']; remove: (id: string) => void; onNext: () => void }) {
  const [name, setName] = useState('')
  const colors = Object.keys(AVATAR_COLORS)
  const [color, setColor] = useState(colors[profiles.length % colors.length])
  const [age, setAge] = useState<AgeBand>('big')
  const full = profiles.length >= MAX_PROFILES

  const submit = () => {
    if (!name.trim() || full) return
    add({ name: name.trim(), color, age })
    setName('')
    setColor(colors[(profiles.length + 1) % colors.length])
  }

  return (
    <>
      <h1>Who will watch?</h1>
      <p className="lead">Add up to {MAX_PROFILES} children. Each gets their own shelf and limits.</p>
      {profiles.length > 0 && (
        <ul className="plain-list">
          {profiles.map((p) => (
            <li key={p.id} className="list-row">
              <ProfileAvatar name={p.name} color={p.color} size={40} />
              <span className="grow">
                <strong>{p.name}</strong>
                <small className="muted">{p.age === 'little' ? 'Ages 3 to 5' : 'Ages 6 to 12'}</small>
              </span>
              <button className="icon-btn" onClick={() => remove(p.id)} aria-label={`Remove ${p.name}`}>
                <TrashIcon size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {!full && (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
        >
          <Field label="Name">
            <input className="input" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} maxLength={20} placeholder="Child’s first name" autoComplete="off" />
          </Field>
          <Field label="Pick a friend">
            <div className="swatches" role="radiogroup" aria-label="Avatar">
              {colors.map((c) => (
                <button type="button" key={c} role="radio" aria-checked={color === c} aria-label={AVATAR_COLORS[c].label} className={color === c ? 'swatch on' : 'swatch'} onClick={() => setColor(c)}><ProfileAvatar name="" color={c} size={44} /></button>
              ))}
            </div>
          </Field>
          <Field label="Age">
            <Segmented label="Age band" value={age} onChange={setAge} options={[{ value: 'little', label: 'Ages 3 to 5' }, { value: 'big', label: 'Ages 6 to 12' }]} />
          </Field>
          <button type="submit" className="btn btn-secondary" disabled={!name.trim()}>
            <PlusIcon size={20} /> Add child
          </button>
        </form>
      )}
      <div className="sticky-cta">
        <button className="btn btn-primary" onClick={onNext} disabled={profiles.length === 0}>
          Continue
        </button>
      </div>
    </>
  )
}
