import { useState } from 'react'
import { useStore } from '../lib/store'
import { usageFor, localDateKey } from '../lib/timeLimit'
import { ProfileAvatar } from '../ui/Avatar'
import { PlusIcon, TrashIcon } from '../ui/Icons'
import { Field, Segmented, Stepper, Toggle } from './widgets'
import { AVATAR_COLORS, MAX_PROFILES, type AgeBand, type Profile } from '../lib/types'
import { formatMinutes } from '../lib/format'

export function Kids() {
  const { state, addProfile } = useStore()
  const [adding, setAdding] = useState(false)
  return (
    <>
      <div className="page-head">
        <h1>Children</h1>
        {state.profiles.length < MAX_PROFILES && (
          <button className="btn btn-secondary" onClick={() => setAdding(!adding)}>
            <PlusIcon size={20} /> Add child
          </button>
        )}
      </div>
      {adding && <NewChild onDone={(p) => { if (p) addProfile(p); setAdding(false) }} />}
      <ul className="plain-list cards">
        {state.profiles.map((p) => (
          <KidCard key={p.id} p={p} />
        ))}
      </ul>
    </>
  )
}

function NewChild({ onDone }: { onDone: (p?: { name: string; color: string; age: AgeBand }) => void }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('green')
  const [age, setAge] = useState<AgeBand>('big')
  return (
    <section className="card form">
      <Field label="Name"><input className="input" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} maxLength={20} /></Field>
      <Field label="Pick a friend">
        <div className="swatches" role="radiogroup" aria-label="Avatar">
          {Object.entries(AVATAR_COLORS).map(([k, c]) => (
            <button type="button" key={k} role="radio" aria-checked={color === k} aria-label={c.label} className={color === k ? 'swatch on' : 'swatch'} onClick={() => setColor(k)}><ProfileAvatar name="" color={k} size={44} /></button>
          ))}
        </div>
      </Field>
      <Field label="Age"><Segmented label="Age band" value={age} onChange={setAge} options={[{ value: 'little', label: 'Ages 3 to 5' }, { value: 'big', label: 'Ages 6 to 12' }]} /></Field>
      <div className="actions">
        <button className="btn btn-primary" disabled={!name.trim()} onClick={() => onDone({ name: name.trim(), color, age })}>Add</button>
        <button className="btn btn-quiet" onClick={() => onDone()}>Cancel</button>
      </div>
    </section>
  )
}

function KidCard({ p }: { p: Profile }) {
  const { state, updateProfile, removeProfile, addBonusMinutes } = useStore()
  const [confirm, setConfirm] = useState(false)
  const used = usageFor(state.usage[p.id], localDateKey(new Date()))
  return (
    <li className="card kid">
      <div className="kid-head">
        <ProfileAvatar name={p.name} color={p.color} size={48} />
        <div className="grow">
          <h2 className="source-title">{p.name}</h2>
          <p className="muted">{formatMinutes(used.seconds)} today</p>
        </div>
        {confirm ? (
          <div className="confirm" role="alert">
            <span>Remove {p.name}?</span>
            <button className="btn btn-danger" onClick={() => removeProfile(p.id)}>Remove</button>
            <button className="btn btn-quiet" onClick={() => setConfirm(false)}>Keep</button>
          </div>
        ) : (
          <button className="btn btn-quiet remove-btn" onClick={() => setConfirm(true)} title={`Remove ${p.name}`} aria-label={`Remove ${p.name}`}><TrashIcon size={20} /> Remove</button>
        )}
      </div>
      <div className="settings-grid">
        <div className="row-between">
          <div>
            <span className="field-label">Daily limit</span>
            <p className="hint">Counts while a video plays or a game is being played.</p>
          </div>
          <Stepper label="daily limit" value={p.dailyLimitMin} min={5} max={240} step={5} unit="min" onChange={(v) => updateProfile(p.id, { dailyLimitMin: v })} />
        </div>
        <Toggle label="Games" hint="Seven calm learning games. They work without internet, and their time counts toward the limit." checked={p.games !== false} onChange={(v) => updateProfile(p.id, { games: v })} />
        <Toggle label="Shorts" hint="Short videos, shown in a swipe reel. Only Shorts you approved appear." checked={p.shortsEnabled} onChange={(v) => updateProfile(p.id, { shortsEnabled: v })} />
        {p.shortsEnabled && (
          <div className="row-between">
            <div>
              <span className="field-label">Shorts per visit</span>
              <p className="hint">The reel ends after this many.</p>
            </div>
            <Stepper label="Shorts per visit" value={p.shortsPerSession} min={3} max={30} unit="Shorts" onChange={(v) => updateProfile(p.id, { shortsPerSession: v })} />
          </div>
        )}
        <Toggle label="Play next approved video" hint="After a video ends, a 5-second countdown starts the next one." checked={p.autoplayNext} onChange={(v) => updateProfile(p.id, { autoplayNext: v })} />
        <div className="row-between">
          <span className="field-label">Age</span>
          <Segmented label="Age band" value={p.age} onChange={(a) => updateProfile(p.id, { age: a })} options={[{ value: 'little', label: 'Ages 3 to 5' }, { value: 'big', label: 'Ages 6 to 12' }]} />
        </div>
        <div className="row-between">
          <div>
            <span className="field-label">Need more time today?</span>
            {used.bonusSeconds > 0 && <p className="hint">{formatMinutes(used.bonusSeconds)} added today.</p>}
          </div>
          <button className="btn btn-secondary" onClick={() => addBonusMinutes(p.id, 5)}>Add 5 minutes</button>
        </div>
      </div>
    </li>
  )
}
