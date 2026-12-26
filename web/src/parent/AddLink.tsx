import { useEffect, useRef, useState } from 'react'
import { findLinks, parseYouTubeLink, type ParsedLink } from '../lib/urlParser'
import { API_KEY_HELP, ApiError, fetchOEmbed, fetchPlaylistTitle, MAX_ITEMS, thumbUrl, YouTubeApi } from '../lib/youtube'
import { describeVideos, nameKey, syncList } from '../lib/sync'
import { playlistIds } from '../ui/YouTubePlayer'
import { useStore } from '../lib/store'
import { go } from '../lib/router'
import { deleteMedia, inApp, patchNative, pickMedia, readClipboard, useNative } from '../lib/native'
import { Field, ProfilePicks, Segmented } from './widgets'
import { LinkIcon, PlusIcon } from '../ui/Icons'
import { ReviewSheet } from './ReviewSheet'
import { TrustedChannels } from './TrustedChannels'
import type { Source, Video } from '../lib/types'

/** One video, waiting for the parent's yes. */
interface Preview { video: Video; titleKnown: boolean; playlistId?: string }
/** Several videos, waiting for the parent's ticks. */
interface Review { title: string; thumb?: string; type: Source['type']; ref?: Source['ref']; videos: Video[] }

const NOTHING = 'Nothing playable was found there. It may be private, or its owner may not allow it outside YouTube.'

export function AddLink() {
  const { state, apiKey, addSource } = useStore()
  const { tv, shared, clipboard, media, mediaError, mediaBusy } = useNative()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState<{ message: string; needsKey?: boolean } | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [review, setReview] = useState<Review | null>(null)
  const [profileIds, setProfileIds] = useState<string[]>(state.profiles.map((p) => p.id))
  const [added, setAdded] = useState<{ title: string; shorts: boolean } | null>(null)
  const previewBox = useRef<HTMLElement>(null)

  // Everything that can hand Kidnook a link or a file ends up here, so the parent never has to press "Check".
  useEffect(() => {
    if (!shared) return
    patchNative({ shared: undefined })
    void check(shared)
  })
  useEffect(() => {
    if (clipboard === undefined) return
    patchNative({ clipboard: undefined })
    if (clipboard.trim()) void check(clipboard)
    else setError({ message: 'Nothing is copied yet. In YouTube, tap Share, then Copy link.' })
  })
  useEffect(() => {
    if (!media) return
    patchNative({ media: undefined })
    reset()
    setPreview({ titleKnown: false, video: { id: media.id, title: media.title, channel: 'Our videos', channelKey: 'our-videos', durationSec: media.durationSec, short: false, local: true, fetchedAt: Date.now() } })
  })
  useEffect(() => {
    if (preview) previewBox.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [preview?.video.id])

  function reset() {
    if (preview?.video.local) deleteMedia(preview.video.id) // picked but never approved
    setPreview(null)
    setError(null)
    setAdded(null)
  }

  async function check(input: string) {
    reset()
    const links = findLinks(input)
    setText(input.trim())
    if (links.length === 0) {
      const parsed = parseYouTubeLink(input)
      return setError({ message: parsed.type === 'invalid' ? parsed.reason : NOTHING })
    }
    setBusy('Checking')
    try {
      if (links.length === 1) await checkOne(links[0])
      else {
        const ids: string[] = []
        for (const l of links) {
          if (l.type === 'video') ids.push(l.id)
          if (l.type === 'playlist') ids.push(...(await playlistIds(l.id)))
        }
        openReview({ title: '', type: 'playlist', videos: await describe(ids) })
      }
    } catch (e) {
      setError({ message: e instanceof ApiError ? e.message : 'Could not reach YouTube. Check your internet connection and try again.' })
    } finally {
      setBusy('')
    }
  }

  const describe = (ids: string[]) => describeVideos(ids, (done, total) => setBusy(`Loading ${done} of ${total}`))

  function openReview(r: Review) {
    if (r.videos.length === 0) return setError({ message: NOTHING })
    setReview({ ...r, title: r.title || `${r.videos.length} videos` })
  }

  async function checkOne(link: ParsedLink) {
    if (link.type === 'video') {
      const info = await fetchOEmbed(link.id, true) // asking as a Short is the only way YouTube tells a Short from a long video
      setPreview({
        titleKnown: !!info,
        playlistId: link.playlistId,
        video: { id: link.id, title: info?.title ?? '', channel: info?.channel || 'Unknown channel', channelKey: nameKey(info?.channel ?? ''), handle: info?.handle, short: link.isShortLink || !!info?.portrait, fetchedAt: Date.now() },
      })
    } else if (link.type === 'playlist') {
      await openPlaylist(link.id)
    } else if (link.type === 'channel') {
      if (apiKey) {
        const api = new YouTubeApi(apiKey)
        const info = await api.resolveChannel(link)
        if (!info) return setError({ message: 'YouTube could not find that channel. Check the link.' })
        const { videos } = await syncList(api, info.uploadsPlaylistId, link.shortsTab ? 'short' : 'both')
        openReview({ title: info.title, thumb: info.thumbUrl, type: 'channel', ref: { playlistId: info.uploadsPlaylistId, channelId: info.id }, videos })
      } else if (link.by === 'id') {
        // A channel's uploads are a playlist with the same id, starting UU instead of UC.
        const playlistId = `UU${link.value.slice(2)}`
        const videos = await describe(await playlistIds(playlistId))
        openReview({ title: videos[0]?.channel ?? '', type: 'channel', ref: { playlistId, channelId: link.value }, videos })
      } else setError({ message: 'Kidnook cannot open a whole channel from an @name.', needsKey: true })
    }
  }

  async function openPlaylist(id: string) {
    if (apiKey) {
      const api = new YouTubeApi(apiKey)
      const info = await api.playlistInfo(id)
      if (!info) return setError({ message: 'YouTube could not find that playlist. It may be private.' })
      const { videos } = await syncList(api, id, 'both')
      return openReview({ title: info.title, thumb: info.thumbUrl, type: 'playlist', ref: { playlistId: id }, videos })
    }
    const [title, ids] = await Promise.all([fetchPlaylistTitle(id), playlistIds(id)])
    openReview({ title: title ?? 'Playlist', type: 'playlist', ref: { playlistId: id }, videos: await describe(ids) })
  }

  async function wholePlaylist(id: string) {
    setPreview(null)
    setBusy('Checking')
    try {
      await openPlaylist(id)
    } catch (e) {
      setError({ message: e instanceof ApiError ? e.message : 'Could not reach YouTube. Check your internet connection and try again.' })
    } finally {
      setBusy('')
    }
  }

  function approve() {
    if (!preview) return
    const video = { ...preview.video, title: preview.video.title.trim() || 'Untitled video' }
    addSource({ type: 'video', title: video.title, videoIds: [video.id], profileIds, take: video.short ? 'short' : 'long', fetchedAt: Date.now() }, [video])
    setPreview(null)
    done(video.title, video.short)
  }

  function confirmReview(ids: string[], kids: string[]) {
    if (!review) return
    const keep = review.videos.filter((v) => ids.includes(v.id))
    const allShorts = keep.every((v) => v.short)
    addSource({ type: review.type, title: review.title, thumbUrl: review.thumb, videoIds: keep.map((v) => v.id), profileIds: kids, take: allShorts ? 'short' : 'both', ref: review.ref, fetchedAt: Date.now() }, keep)
    setReview(null)
    done(review.title, allShorts)
  }

  function done(title: string, shorts: boolean) {
    setAdded({ title, shorts })
    setText('')
  }

  const edit = (patch: Partial<Video>) => setPreview((p) => p && { ...p, video: { ...p.video, ...patch } })
  const v = preview?.video
  const titleField = v && (
    <Field label="Title" hint={v.local ? 'Give it a name your child will know.' : preview.titleKnown ? undefined : 'YouTube would not share the title. Type one so you can recognise it later.'}>
      <input className="input" aria-label="Title" value={v.title} onChange={(e) => edit({ title: e.target.value })} placeholder="Video title" />
    </Field>
  )

  return (
    <>
      <div className="page-hero">
        <div>
          <h1>Add videos</h1>
          <p>Only what you add ever shows up for your children.</p>
        </div>
        <img src="./mascot/presenting.png" alt="" width={96} height={96} />
      </div>
      {tv && <TrustedChannels title="Pick from trusted channels" />}
      <section className="card form">
        {inApp() && !tv && (
          <ol className="howto" aria-label="The easy way">
            <li><span className="step-n">1</span> Find a video or playlist in the YouTube app</li>
            <li><span className="step-n">2</span> Tap Share, then Kidnook</li>
            <li><span className="step-n">3</span> Approve it here</li>
          </ol>
        )}
        <Field label={inApp() && !tv ? 'Or paste a link' : 'Paste a YouTube link'} hint={tv ? 'Typing with a remote is slow. The Google TV app on your phone can act as the keyboard, so you can paste there.' : `Videos, Shorts and playlists, up to ${MAX_ITEMS} at a time. You can paste several links at once.`}>
          <form className="inline" onSubmit={(e) => { e.preventDefault(); void check(text) }}>
            <input
              className="input grow"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onPaste={(e) => { e.preventDefault(); void check(e.clipboardData.getData('text')) }}
              placeholder="youtube.com/watch?v=…"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              aria-label="YouTube link"
            />
            {text.trim() || busy || tv ? (
              <button type="submit" className="btn btn-primary" disabled={!!busy || !text.trim()}>{busy || 'Find it'}</button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={() => void readClipboard()}><LinkIcon size={20} /> Paste</button>
            )}
          </form>
        </Field>

        {error && (
          <div className={error.needsKey ? 'notice notice-info' : 'notice notice-error'} role="alert">
            <p>{error.message}</p>
            {error.needsKey && (
              <>
                <p>Instead, open the channel in YouTube, tap Playlists, and share a playlist you like. Or look for the channel in the trusted list below.</p>
                <p>To add whole channels you need a free <a href={API_KEY_HELP} target="_blank" rel="noreferrer">key from Google</a>, pasted in <a href="#/parent/settings">Settings</a>.</p>
              </>
            )}
          </div>
        )}
        {added && (
          <div className="notice notice-ok" role="status">
            <p>Added “{cleanedLabel(added.title)}”.</p>
            {added.shorts && <p>Shorts are now on for the children you picked. They will find them in the Shorts tab.</p>}
            <p><a href="#/parent/library">See the library</a> or add another.</p>
          </div>
        )}
      </section>

      {preview && v && (
        <section className="card form preview" aria-label="Preview" ref={previewBox}>
          <div className="preview-card">
            <img className="preview-thumb" src={thumbUrl(v.id)} alt="" />
            <div className="grow">
              {preview.titleKnown ? (
                <>
                  <h2 className="source-title">{v.title}</h2>
                  <p className="muted">{v.channel} · {v.short ? 'Short' : 'Long video'}</p>
                </>
              ) : titleField}
            </div>
          </div>
          {!v.local && (
            <details className="more">
              <summary>Change the title or type</summary>
              <div className="form">
                {preview.titleKnown && titleField}
                <Field label="Plays as" hint="Shorts go in the Shorts reel, long videos on the shelf.">
                  <Segmented label="Long video or Short" value={v.short ? 'short' : 'long'} onChange={(k) => edit({ short: k === 'short' })} options={[{ value: 'long', label: 'Long video' }, { value: 'short', label: 'Short' }]} />
                </Field>
              </div>
            </details>
          )}
          {state.profiles.length > 1 && (
            <Field label="Show to">
              <ProfilePicks profiles={state.profiles} selected={profileIds} onChange={setProfileIds} />
            </Field>
          )}
          <div className="actions">
            <button className="btn btn-primary" onClick={approve} disabled={profileIds.length === 0}><PlusIcon size={20} /> Approve and add</button>
            {preview.playlistId && <button className="btn btn-secondary" onClick={() => void wholePlaylist(preview.playlistId as string)}>See the whole playlist</button>}
            <button className="btn btn-quiet" onClick={reset}>Cancel</button>
          </div>
          {profileIds.length === 0 && <p className="hint">Pick at least one child.</p>}
        </section>
      )}

      {inApp() && !tv && (
        <section className="card form">
          <div className="row-between">
            <div className="offline-text">
              <h2 className="section-title">Videos that play offline</h2>
              <p className="lead">Pick a video file you already have on this phone, like a family clip or a lesson you saved. Kidnook keeps its own copy, so it plays with no internet and uses no data. YouTube videos cannot be saved: YouTube does not allow it.</p>
            </div>
            <button className="btn btn-secondary" onClick={() => { patchNative({ mediaError: undefined }); pickMedia() }} disabled={mediaBusy}>
              <PlusIcon size={20} /> {mediaBusy ? 'Copying' : 'Choose a video'}
            </button>
          </div>
          {mediaError && <p className="notice notice-error" role="alert">{mediaError}</p>}
        </section>
      )}

      {!tv && <TrustedChannels title="Or pick from trusted channels" />}
      {review && (
        <ReviewSheet
          title={review.title}
          items={review.videos.map((x) => ({ id: x.id, title: x.title, short: x.short }))}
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
