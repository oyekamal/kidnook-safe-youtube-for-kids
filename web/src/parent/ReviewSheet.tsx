import { useEffect, useRef, useState } from 'react'
import { YouTubePlayer } from '../ui/YouTubePlayer'
import { ClipIcon, PlayIcon, TrashIcon } from '../ui/Icons'
import { ProfilePicks } from './widgets'
import { thumbUrl } from '../lib/youtube'
import { cleanTitle } from '../lib/format'
import type { Profile } from '../lib/types'

export interface ReviewItem { id: string; title: string; short: boolean }

interface Props {
  title: string
  sub?: string
  items: ReviewItem[]
  profiles: Profile[]
  /** Ticked at the start. Defaults to everything. */
  initialIds?: string[]
  initialKids?: string[]
  /** Set when editing something already on a shelf. */
  onRemove?: () => void
  onConfirm: (ids: string[], kids: string[]) => void
  onClose: () => void
}

/** Review a channel or playlist: every video and Short with a tick, preview by tapping a thumbnail, then choose children. */
export function ReviewSheet({ title, sub, items, profiles, initialIds, initialKids, onRemove, onConfirm, onClose }: Props) {
  const [ticked, setTicked] = useState<Set<string>>(() => new Set(initialIds ?? items.map((i) => i.id)))
  const [kids, setKids] = useState<string[]>(initialKids ?? profiles.map((p) => p.id))
  const [preview, setPreview] = useState<ReviewItem | null>(null)
  const [blocked, setBlocked] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    box.current?.focus()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const long = items.filter((i) => !i.short)
  const shorts = items.filter((i) => i.short)
  const toggle = (id: string) => setTicked((t) => { const n = new Set(t); n.has(id) ? n.delete(id) : n.add(id); return n })
  const all = ticked.size === items.length
  const chosen = items.filter((i) => ticked.has(i.id)).map((i) => i.id)
  const names = profiles.filter((p) => kids.includes(p.id)).map((p) => p.name)
  const label = names.length === 0 ? 'Add to a shelf' : names.length === 1 ? `Add to ${names[0]}’s shelf` : names.length === 2 ? `Add to ${names[0]}’s and ${names[1]}’s shelves` : `Add to ${names.length} shelves`

  const card = (v: ReviewItem) => (
    <li key={v.id} className={v.short ? 'rv rv-short' : 'rv'}>
      <button type="button" className="rv-thumb" onClick={() => { setPreview(v); setBlocked(false); box.current?.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label={`Preview ${cleanTitle(v.title)}`}>
        <img src={thumbUrl(v.id)} alt="" loading="lazy" />
        <span className="rv-play"><PlayIcon size={22} /></span>
      </button>
      <label className="rv-tick">
        <input type="checkbox" checked={ticked.has(v.id)} onChange={() => toggle(v.id)} />
        <span className="rv-title">{cleanTitle(v.title)}</span>
      </label>
    </li>
  )

  return (
    <div className="sheet-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={`Review ${title}`}>
        <header className="sheet-head">
          <div className="grow">
            <h2>{title}</h2>
            <p className="muted">{sub ?? `${long.length} videos${shorts.length ? `, ${shorts.length} Shorts` : ''}`} · {chosen.length} ticked</p>
          </div>
          <button type="button" className="btn btn-quiet" onClick={() => setTicked(new Set(all ? [] : items.map((i) => i.id)))}>{all ? 'Untick all' : 'Tick all'}</button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
        </header>
        <div className="sheet-body" ref={box} tabIndex={-1}>
          {preview && (
            <div className="sheet-preview-wrap">
              <div className={preview.short ? 'sheet-preview short' : 'sheet-preview'}>
                {blocked ? <p className="sheet-blocked">The owner does not allow this one outside YouTube.</p> : <YouTubePlayer key={preview.id} videoId={preview.id} onError={(c) => (c === 100 || c === 101 || c === 150 || c === 5) && setBlocked(true)} />}
              </div>
              <button type="button" className="btn btn-quiet" onClick={() => setPreview(null)}>Stop preview</button>
            </div>
          )}
          {long.length > 0 && (
            <section aria-label="Videos">
              <h3 className="sheet-h">Videos</h3>
              <ul className="plain-list rv-grid">{long.map(card)}</ul>
            </section>
          )}
          {shorts.length > 0 && (
            <section aria-label="Shorts">
              <h3 className="sheet-h"><ClipIcon size={20} /> Shorts</h3>
              <ul className="plain-list rv-row">{shorts.map(card)}</ul>
            </section>
          )}
        </div>
        <footer className="sheet-foot">
          {profiles.length === 0 ? <p className="hint">Add a child first.</p> : profiles.length > 1 && <ProfilePicks profiles={profiles} selected={kids} onChange={setKids} />}
          <div className="actions">
            <button type="button" className="btn btn-primary" disabled={chosen.length === 0 || kids.length === 0} onClick={() => onConfirm(chosen, kids)}>{onRemove ? 'Save changes' : label}</button>
            {onRemove && <button type="button" className="btn btn-quiet remove-btn" onClick={onRemove}><TrashIcon size={20} /> Remove channel</button>}
          </div>
        </footer>
      </div>
    </div>
  )
}
