import { useId, type ReactNode } from 'react'
import { ProfileAvatar } from '../ui/Avatar'
import { CheckIcon } from '../ui/Icons'
import type { Profile } from '../lib/types'

export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  const id = useId()
  return (
    <div className="row-between">
      <div>
        <label htmlFor={id} className="field-label">{label}</label>
        {hint && <p className="hint">{hint}</p>}
      </div>
      <button type="button" id={id} role="switch" aria-checked={checked} className={checked ? 'switch on' : 'switch'} onClick={() => onChange(!checked)}>
        <span className="switch-text">{checked ? 'On' : 'Off'}</span>
        <span className="switch-knob" />
      </button>
    </div>
  )
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button type="button" key={o.value} role="radio" aria-checked={value === o.value} className={value === o.value ? 'seg-btn active' : 'seg-btn'} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Stepper({ value, onChange, min, max, step = 1, unit, label }: { value: number; onChange: (v: number) => void; min: number; max: number; step?: number; unit: string; label: string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" className="icon-btn" aria-label={`Less ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}>
        −
      </button>
      <output className="stepper-value">
        {value} <span>{unit}</span>
      </output>
      <button type="button" className="icon-btn" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}>
        +
      </button>
    </div>
  )
}

/** Choose which children get something. Each child is a checkbox that shows as a coloured avatar with the name. */
export function ProfilePicks({ profiles, selected, onChange }: { profiles: Profile[]; selected: string[]; onChange: (ids: string[]) => void }) {
  return (
    <div className="picks" role="group" aria-label="Children">
      {profiles.map((p) => {
        const on = selected.includes(p.id)
        return (
          <button type="button" key={p.id} role="checkbox" aria-checked={on} className={on ? 'pick on' : 'pick'} onClick={() => onChange(on ? selected.filter((x) => x !== p.id) : [...selected, p.id])}>
            <ProfileAvatar name={p.name} color={p.color} size={28} />
            <span>{p.name}</span>
            {on && <CheckIcon size={18} />}
          </button>
        )
      })}
    </div>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <p className="hint">{hint}</p>}
    </div>
  )
}
