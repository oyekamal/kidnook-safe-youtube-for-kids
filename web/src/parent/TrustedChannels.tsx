import { useState } from 'react'
import { useStore, uid } from '../lib/store'
import { AGE_BANDS, CATALOG_CATEGORIES, CATALOG_CHANNELS, CRITERIA_URL, LANG_LABEL, filterChannels, type CatalogChannel } from '../lib/catalog'
import { thumbUrl, YouTubeApi } from '../lib/youtube'
import { syncList } from '../lib/sync'
import { parseYouTubeLink } from '../lib/urlParser'
import { isTv } from '../lib/native'
import { CategoryIcon, CheckIcon, InfoIcon, PlusIcon } from '../ui/Icons'
import { Segmented } from './widgets'
import { ReviewSheet } from './ReviewSheet'

/** The trusted channels section of the Add screen. */
export function TrustedChannels({ title }: { title: string }) {
  const { state, apiKey, addCatalogChannels, removeSource, mergeVideos, updateSource } = useStore()
  const [category, setCategory] = useState('')
  const [age, setAge] = useState('')
  const [lang, setLang] = useState('')
  const [open, setOpen] = useState<CatalogChannel | null>(null)
  const allKids = state.profiles.map((p) => p.id)
  const list = filterChannels(CATALOG_CHANNELS, { category, age, lang })
  const sourceOf = (c: CatalogChannel) => state.sources.find((s) => s.catalogHandle === c.handle)

  // With a key: look up the channel and add its newest uploads on top of the verified examples.
  const pullUploads = async (c: CatalogChannel, sourceId: string, keep: string[]) => {
    try {
      const api = new YouTubeApi(apiKey)
      const link = parseYouTubeLink(c.url)
      if (link.type !== 'channel') return
      const info = await api.resolveChannel(link)
      if (!info) return
      const { ids, videos } = await syncList(api, info.uploadsPlaylistId, 'both')
      const known = new Set(c.videos.map((v) => v.id))
      mergeVideos(videos)
      updateSource(sourceId, { videoIds: [...keep, ...ids.filter((i) => !known.has(i))], ref: { playlistId: info.uploadsPlaylistId, channelId: info.id }, thumbUrl: info.thumbUrl, fetchedAt: Date.now() })
    } catch {
      /* the verified examples stay */
    }
  }

  const confirm = (c: CatalogChannel, ids: string[], kids: string[]) => {
    const existing = sourceOf(c)
    const id = existing?.id ?? uid()
    addCatalogChannels([c], kids, { [c.handle]: id }, ids)
    // Only widen to the channel's full uploads when the parent kept every example.
    if (apiKey && !existing && ids.length === c.videos.length) void pullUploads(c, id, ids)
    setOpen(null)
  }
  const addAll = () => {
    const ids: Record<string, string> = {}
    list.filter((c) => !sourceOf(c)).forEach((c) => (ids[c.handle] = uid()))
    const fresh = list.filter((c) => !sourceOf(c))
    addCatalogChannels(fresh, allKids, ids)
    if (apiKey) for (const c of fresh) void pullUploads(c, ids[c.handle], c.videos.map((v) => v.id))
  }
  const catLabel = CATALOG_CATEGORIES.find((c) => c.id === category)?.label
  const allAdded = list.length > 0 && list.every((c) => sourceOf(c))
  const src = open ? sourceOf(open) : undefined

  return (
    <section className="trusted" aria-labelledby="trusted-h">
      <h2 id="trusted-h" className="trusted-title">{title}</h2>
      <p className="lead">
        Every channel here was chosen for real teaching, age fit and calm pacing, with reasons you can read. Open one to see its videos and Shorts, untick any you don’t want, then add it.{' '}
        {!isTv() && <a href={CRITERIA_URL} target="_blank" rel="noreferrer">How we choose</a>}
      </p>
      <div className="chips browse-chips" role="group" aria-label="Category">
        <button type="button" className={category === '' ? 'chip active cat-chip' : 'chip cat-chip'} aria-pressed={category === ''} onClick={() => setCategory('')}>
          <CategoryIcon id="all" size={20} /> All
        </button>
        {CATALOG_CATEGORIES.map((c) => (
          <button type="button" key={c.id} className={category === c.id ? 'chip active cat-chip' : 'chip cat-chip'} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
            <CategoryIcon id={c.id} size={20} /> {c.label}
          </button>
        ))}
      </div>
      <div className="browse-filters">
        <div>
          <span className="field-label">Age</span>
          <Segmented label="Age" value={age} onChange={setAge} options={[{ value: '', label: 'All' }, ...AGE_BANDS.map((a) => ({ value: a, label: a }))]} />
        </div>
        <div>
          <span className="field-label">Language</span>
          <Segmented label="Language" value={lang} onChange={setLang} options={[{ value: '', label: 'All' }, { value: 'en', label: 'English' }, { value: 'ur', label: 'Urdu' }]} />
        </div>
        <button type="button" className="btn btn-secondary" disabled={list.length === 0 || allAdded || state.profiles.length === 0} onClick={addAll}>
          <PlusIcon size={20} /> {category ? `Select all in ${catLabel}` : 'Select all shown'}
        </button>
      </div>
      {list.length === 0 ? (
        <p className="muted">No channels match. Try another age or language.</p>
      ) : (
        <ul className="plain-list browse-grid">
          {list.map((c) => {
            const added = !!sourceOf(c)
            const shorts = c.videos.filter((v) => v.short).length
            return (
              <li key={c.handle} className="card bcard">
                <button type="button" className="bcard-open" onClick={() => setOpen(c)} aria-label={`Open ${c.name}`}>
                  <img className="bcard-cover" src={thumbUrl(c.videos[0].id)} alt="" loading="lazy" />
                </button>
                <div className="bcard-body">
                  <h3 className="bcard-name">{c.name}</h3>
                  <p className="bcard-meta">
                    Ages {c.ages.join(', ')} · {c.languages.map((l) => LANG_LABEL[l] ?? l).join(', ')} · {c.videos.length} videos{shorts ? `, ${shorts} Shorts` : ''}
                  </p>
                  <p>{c.why}</p>
                  {c.caution && (
                    <p className="bcard-caution">
                      <InfoIcon size={18} /> <span>{c.caution}</span>
                    </p>
                  )}
                  <button type="button" className={added ? 'btn btn-secondary bcard-add on' : 'btn btn-primary bcard-add'} onClick={() => setOpen(c)} disabled={state.profiles.length === 0}>
                    {added ? <CheckIcon size={20} /> : <PlusIcon size={20} />} {added ? 'Added, review' : 'Review and add'}
                    <span className="sr-only"> {c.name}</span>
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {open && (
        <ReviewSheet
          key={open.handle}
          title={open.name}
          items={open.videos.map((v) => ({ id: v.id, title: v.title, short: v.short }))}
          profiles={state.profiles}
          initialIds={src?.videoIds}
          initialKids={src?.profileIds}
          onRemove={src ? () => { removeSource(src.id); setOpen(null) } : undefined}
          onConfirm={(ids, kids) => confirm(open, ids, kids)}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}
