import { useState } from 'react'
import { useStore, videoIsShort } from '../lib/store'
import { thumbUrl } from '../lib/youtube'
import { cleanTitle, formatDuration } from '../lib/format'
import { CRITERIA_URL } from '../lib/catalog'
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, PlusIcon, TrashIcon } from '../ui/Icons'
import { ProfilePicks, Segmented } from './widgets'
import type { Source } from '../lib/types'

const TYPE_LABEL = { video: 'Video', channel: 'Channel', playlist: 'Playlist' } as const

export function Library() {
  const { state, loadDemo } = useStore()
  if (state.sources.length === 0) {
    return (
      <section className="card empty-card">
        <img src="./mascot/presenting.png" alt="" width={140} height={140} />
        <h1>Nothing on the shelf yet</h1>
        <p className="lead">Your children will see only what you add here.</p>
        <div className="stage-actions">
          <a className="btn btn-primary" href="#/parent/add"><PlusIcon size={20} /> Add videos</a>
          <button className="btn btn-quiet" onClick={loadDemo}>Try with sample videos</button>
        </div>
      </section>
    )
  }
  return (
    <>
      <div className="page-head">
        <h1>Library</h1>
        <a className="btn btn-quiet" href={CRITERIA_URL} target="_blank" rel="noreferrer">How we vet channels</a>
      </div>
      <ul className="plain-list cards">
        {state.sources.map((s) => (
          <SourceRow key={s.id} source={s} />
        ))}
      </ul>
    </>
  )
}

function SourceRow({ source }: { source: Source }) {
  const { state, removeSource, setSourceProfiles, setVideoKind, updateProfile } = useStore()
  const [open, setOpen] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const videos = source.videoIds.map((id) => state.videos[id]).filter(Boolean)
  const first = videos[0]
  const shorts = videos.filter(videoIsShort).length
  const thumb = source.thumbUrl ?? (first ? thumbUrl(first.id) : undefined)
  const single = source.type === 'video' && first
  const stale = videos.some((v) => v.stale)
  const shortsOff = shorts > 0 ? state.profiles.filter((p) => source.profileIds.includes(p.id) && !p.shortsEnabled) : []

  return (
    <li className="card source">
      <div className="source-top">
        {thumb && <img className="source-thumb" src={thumb} alt="" />}
        <div className="grow">
          <h2 className="source-title">{cleanTitle(source.title || first?.title || 'Untitled')}</h2>
          <p className="muted">
            {single && first.local ? 'Saved on this phone, plays offline' : TYPE_LABEL[source.type]}
            {source.type !== 'video' && ` · ${videos.length} ${videos.length === 1 ? 'video' : 'videos'}${shorts ? `, ${shorts} Shorts` : ''}`}
            {single && !first.local && first.channel && ` · ${first.channel}`}
            {stale && ' · needs refresh'}
          </p>
          {source.catalogHandle && <p className="vetted"><CheckIcon size={16} /> Vetted by Kidnook</p>}
        </div>
        {confirm ? (
          <div className="confirm" role="alert">
            <span>Remove this?</span>
            <button className="btn btn-danger" onClick={() => removeSource(source.id)}>Remove</button>
            <button className="btn btn-quiet" onClick={() => setConfirm(false)}>Keep</button>
          </div>
        ) : (
          <button className="btn btn-quiet remove-btn" onClick={() => setConfirm(true)} title="Remove from the library" aria-label={`Remove ${source.title || 'this item'}`}>
            <TrashIcon size={20} /> <span className="remove-label">Remove</span>
          </button>
        )}
      </div>

      <div className="source-controls">
        <div>
          <span className="field-label">Shows for</span>
          {state.profiles.length === 0 ? <p className="hint">Add a child first.</p> : <ProfilePicks profiles={state.profiles} selected={source.profileIds} onChange={(ids) => setSourceProfiles(source.id, ids)} />}
        </div>
        {single && !first.local && (
          <div>
            <span className="field-label">Plays as</span>
            <Segmented label="Long video or Short" value={videoIsShort(first) ? 'short' : 'long'} onChange={(k) => setVideoKind(first.id, k)} options={[{ value: 'long', label: 'Long video' }, { value: 'short', label: 'Short' }]} />
          </div>
        )}
      </div>

      {shortsOff.length > 0 && (
        <div className="notice notice-info" role="status">
          <span>Shorts are off for {shortsOff.map((p) => p.name).join(' and ')}, so they will not see these yet.</span>
          <button className="btn btn-secondary" onClick={() => shortsOff.forEach((p) => updateProfile(p.id, { shortsEnabled: true }))}>
            Turn Shorts on
          </button>
        </div>
      )}

      {source.type !== 'video' && videos.length > 0 && (
        <>
          <button className="btn btn-quiet" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <ChevronUpIcon size={20} /> : <ChevronDownIcon size={20} />} {open ? 'Hide videos' : 'Show videos'}
          </button>
          {open && (
            <ul className="plain-list vlist">
              {videos.map((v) => (
                <li key={v.id} className="vrow">
                  <img src={thumbUrl(v.id)} alt="" loading="lazy" />
                  <span className="grow">
                    <span className="vrow-title">{cleanTitle(v.title)}</span>
                    <small className="muted">{v.channel}{v.durationSec ? ` · ${formatDuration(v.durationSec)}` : ''}</small>
                  </span>
                  <Segmented label={`${v.title} plays as`} value={videoIsShort(v) ? 'short' : 'long'} onChange={(k) => setVideoKind(v.id, k)} options={[{ value: 'long', label: 'Long' }, { value: 'short', label: 'Short' }]} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </li>
  )
}
