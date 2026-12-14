import { useState } from 'react'
import { parseYouTubeLink, type ParsedLink } from '../lib/urlParser'
import { API_KEY_HELP, ApiError, fetchOEmbed, thumbUrl, YouTubeApi, type ChannelInfo, type PlaylistInfo } from '../lib/youtube'
import { syncList, type Take } from '../lib/sync'
import { useStore } from '../lib/store'
import { go } from '../lib/router'
import { Field, ProfilePicks, Segmented } from './widgets'
import { LinkIcon } from '../ui/Icons'
import { ReviewSheet } from './ReviewSheet'
import { TrustedChannels } from './TrustedChannels'
import type { Video } from '../lib/types'

type Preview =
  | { kind: 'video'; id: string; fromShortsPath: boolean; title: string; channel: string; handle?: string; fromOEmbed: boolean; playlistId?: string }
  | { kind: 'channel'; info: ChannelInfo; take: Take }
  | { kind: 'playlist'; info: PlaylistInfo; take: Take }

export function AddLink() {
  const { state, apiKey, addSource } = useStore()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<{ message: string; needsKey?: boolean } | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [kind, setKind] = useState<'long' | 'short'>('long')
  const [scope, setScope] = useState<'video' | 'playlist'>('video')
  const [profileIds, setProfileIds] = useState<string[]>(state.profiles.map((p) => p.id))
  const [added, setAdded] = useState('')
  const [addedShorts, setAddedShorts] = useState(false)
  const [review, setReview] = useState<{ title: string; thumb?: string; ref: { playlistId: string; channelId?: string }; take: Take; videos: Video[] } | null>(null)

  const needsKey = (message: string) => setError({ message, needsKey: true })

  async function check() {
    setError(null)
    setPreview(null)
    setAdded('')
    const parsed: ParsedLink = parseYouTubeLink(text)
    if (parsed.type === 'invalid') return setError({ message: parsed.reason })
    setBusy(true)
    try {
      if (parsed.type === 'video') {
        const info = await fetchOEmbed(parsed.id, parsed.isShortLink)
        setKind(parsed.isShortLink ? 'short' : 'long')
        setScope('video')
        setPreview({ kind: 'video', id: parsed.id, fromShortsPath: parsed.isShortLink, title: info?.title ?? '', channel: info?.channel ?? '', handle: info?.handle, fromOEmbed: !!info, playlistId: parsed.playlistId })
        return
      }
      if (!apiKey) return needsKey(parsed.type === 'channel' ? 'Adding a whole channel needs a YouTube Data API key.' : 'Adding a playlist needs a YouTube Data API key.')
      const api = new YouTubeApi(apiKey)
      if (parsed.type === 'channel') {
        const info = await api.resolveChannel(parsed)
        if (!info) return setError({ message: 'YouTube could not find that channel. Check the link.' })
        setPreview({ kind: 'channel', info, take: parsed.shortsTab ? 'short' : 'both' })
      } else {
        const info = await api.playlistInfo(parsed.id)
        if (!info) return setError({ message: 'YouTube could not find that playlist. It may be private.' })
        setPreview({ kind: 'playlist', info, take: 'both' })
      }
    } catch (e) {
      setError({ message: e instanceof ApiError ? e.message : 'Something went wrong. Try again.' })
    } finally {
      setBusy(false)
    }
  }

  async function approve() {
    if (!preview) return
    const now = Date.now()
    if (preview.kind === 'video' && scope === 'video') {
      const title = preview.title.trim() || 'Untitled video'
      const base: Video = { id: preview.id, title, channelKey: preview.channel ? preview.channel.toLowerCase().replace(/[^a-z0-9]/g, '') : 'unknown', channel: preview.channel || 'Unknown channel', handle: preview.handle, short: kind === 'short', fetchedAt: now }
      addSource({ type: 'video', title, videoIds: [preview.id], profileIds, take: kind, fetchedAt: now }, [base])
      return done(title, kind === 'short')
    }
    setBusy(true)
    setError(null)
    try {
      const api = new YouTubeApi(apiKey)
      let playlistId: string
      let take: Take
      let title: string
      let thumb: string | undefined
      let ref: { playlistId: string; channelId?: string }
      if (preview.kind === 'channel') {
        playlistId = preview.info.uploadsPlaylistId
        take = preview.take
        title = preview.info.title
        thumb = preview.info.thumbUrl
        ref = { playlistId, channelId: preview.info.id }
      } else if (preview.kind === 'playlist') {
        playlistId = preview.info.id
        take = preview.take
        title = preview.info.title
        thumb = preview.info.thumbUrl
        ref = { playlistId }
      } else {
        playlistId = preview.playlistId as string
        take = 'both'
        title = (await api.playlistInfo(playlistId))?.title ?? 'Playlist'
        ref = { playlistId }
      }
      const { ids, videos } = await syncList(api, playlistId, take)
      if (ids.length === 0) return setError({ message: 'Nothing playable was found there. Videos that block embedding or are private are skipped.' })
      setReview({ title, thumb, ref, take, videos })
    } catch (e) {
      setError({ message: e instanceof ApiError ? e.message : 'Something went wrong. Try again.' })
    } finally {
      setBusy(false)
    }
  }

  function confirmReview(ids: string[], kids: string[]) {
    if (!review || !preview) return
    const now = Date.now()
    const keep = review.videos.filter((v) => ids.includes(v.id))
    addSource({ type: preview.kind === 'channel' ? 'channel' : 'playlist', title: review.title, thumbUrl: review.thumb, videoIds: keep.map((v) => v.id), profileIds: kids, take: review.take, ref: review.ref, fetchedAt: now }, keep)
    setReview(null)
    done(review.title, review.take === 'short')
  }

  function done(title: string, shorts = false) {
    setAdded(title)
    setAddedShorts(shorts)
    setPreview(null)
    setText('')
  }

  const playlistChoice = preview?.kind === 'video' && preview.playlistId
  const single = preview?.kind === 'video' && scope === 'video'
  return (
    <>
      <div className="page-hero">
        <div>
          <h1>Add videos</h1>
          <p>Only what you add ever shows up for your children.</p>
        </div>
        <img src="./mascot/presenting.png" alt="" width={96} height={96} />
      </div>
      <section className="card form">
        <Field label="YouTube link" hint="A video, a Short, a playlist or a channel. For example youtube.com/watch?v=… or youtube.com/@name">
          <form className="inline" onSubmit={(e) => { e.preventDefault(); void check() }}>
            <input className="input grow" value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste a link, for example youtube.com/watch?v=…" inputMode="url" autoComplete="off" spellCheck={false} aria-label="YouTube link" />
            <button type="submit" className="btn btn-primary" disabled={busy || !text.trim()}>
              <LinkIcon size={20} /> {busy && !preview ? 'Checking' : 'Check link'}
            </button>
          </form>
        </Field>

        {error && (
          <div className={error.needsKey ? 'notice notice-info' : 'notice notice-error'} role="alert">
            <p>{error.message}</p>
            {error.needsKey && (
              <p>
                Videos and Shorts work without one. Channels and playlists need a free key from Google: <a href={API_KEY_HELP} target="_blank" rel="noreferrer">how to get a key</a>, then paste it in <a href="#/parent/settings">Settings</a>.
              </p>
            )}
          </div>
        )}
        {added && (
          <div className="notice notice-ok" role="status">
            <p>Added “{cleanedLabel(added)}”.</p>
            {addedShorts && <p>Shorts are now on for the children you picked. They will find them in the Shorts tab.</p>}
            <p><a href="#/parent/library">See the library</a> or paste another link.</p>
          </div>
        )}
      </section>

      {preview && (
        <section className="card form preview" aria-label="Preview">
          <h2 className="section-title">Preview</h2>
          <div className="preview-card">
            {preview.kind === 'video' ? <img className="preview-thumb" src={thumbUrl(preview.id)} alt="" /> : preview.info.thumbUrl ? <img className="preview-thumb round" src={preview.info.thumbUrl} alt="" /> : null}
            <div className="grow">
              {preview.kind === 'video' ? (
                <>
                  <Field label="Title" hint={preview.fromOEmbed ? undefined : 'YouTube would not share the title from here. Type one so you can recognise it later.'}>
                    <input className="input" aria-label="Title" value={preview.title} onChange={(e) => setPreview({ ...preview, title: e.target.value })} placeholder="Video title" />
                  </Field>
                  {preview.channel && <p className="muted">{preview.channel}{preview.handle ? ` · ${preview.handle}` : ''}</p>}
                </>
              ) : (
                <>
                  <h3 className="source-title">{preview.info.title}</h3>
                  <p className="muted">
                    {preview.kind === 'channel' ? `Channel${preview.info.videoCount ? ` · ${preview.info.videoCount} videos` : ''}` : `Playlist${preview.info.itemCount ? ` · ${preview.info.itemCount} videos` : ''}`}
                    . Up to the newest 150 are added.
                  </p>
                </>
              )}
            </div>
          </div>

          {playlistChoice && (
            <Field label="This link has a playlist too">
              <Segmented label="What to add" value={scope} onChange={setScope} options={[{ value: 'video', label: 'Just this video' }, { value: 'playlist', label: 'The whole playlist' }]} />
              {scope === 'playlist' && !apiKey && <p className="hint">The whole playlist needs a YouTube Data API key (Settings).</p>}
            </Field>
          )}

          {preview.kind === 'video' && scope === 'video' && (
            <Field label="Plays as" hint="Shorts go in the Shorts reel, long videos on the shelf.">
              <Segmented label="Long video or Short" value={kind} onChange={setKind} options={[{ value: 'long', label: 'Long video' }, { value: 'short', label: 'Short' }]} />
            </Field>
          )}
          {preview.kind !== 'video' && (
            <Field label="Take" hint="Shorts are videos up to 3 minutes.">
              <Segmented label="What to take" value={preview.take} onChange={(t) => setPreview({ ...preview, take: t })} options={[{ value: 'long', label: 'Long videos' }, { value: 'short', label: 'Shorts' }, { value: 'both', label: 'Both' }]} />
            </Field>
          )}

          {single && (
            <Field label="Show to">
              {state.profiles.length ? <ProfilePicks profiles={state.profiles} selected={profileIds} onChange={setProfileIds} /> : <p className="hint">Add a child first.</p>}
            </Field>
          )}

          <div className="actions">
            <button className="btn btn-primary" onClick={approve} disabled={busy || (single && profileIds.length === 0) || (scope === 'playlist' && !apiKey)}>
              {busy ? (single ? 'Adding' : 'Loading videos') : single ? 'Approve and add' : 'Review videos'}
            </button>
            <button className="btn btn-quiet" onClick={() => setPreview(null)}>Cancel</button>
          </div>
          {single && profileIds.length === 0 && <p className="hint">Pick at least one child.</p>}
        </section>
      )}
      <TrustedChannels />
      {review && (
        <ReviewSheet
          title={review.title}
          items={review.videos.map((v) => ({ id: v.id, title: v.title, short: v.short }))}
          profiles={state.profiles}
          onConfirm={confirmReview}
          onClose={() => setReview(null)}
        />
      )}
      <p className="hint foot"><button className="link-btn" onClick={() => go('/parent/library')}>Back to library</button></p>
    </>
  )
}

const cleanedLabel = (s: string) => s.replace(/(\s+#\S+)+\s*$/, '')
