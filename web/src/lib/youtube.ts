/**
 * The only place that talks to YouTube.
 *  - Thumbnails: i.ytimg.com (no key).
 *  - Title and channel of one video: the official oEmbed endpoint (no key).
 *  - Channels and playlists: YouTube Data API v3 (key pasted by the parent, kept in this browser).
 * No scraping, no RSS feeds, no proxies.
 */
import { parseIsoDuration } from './shortsClassifier'
import type { ParsedLink } from './urlParser'
import type { Video } from './types'

/** Files the parent picked have ids starting `local-`; the app serves them and their picture from /media/. */
export const mediaUrl = (id: string) => `/media/${id}`
export const thumbUrl = (id: string) => (id.startsWith('local-') ? `${mediaUrl(id)}.jpg` : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`
export const API_KEY_HELP = 'https://developers.google.com/youtube/v3/getting-started'

export interface OEmbedInfo {
  title: string
  channel: string
  handle?: string
  /** Taller than wide. YouTube answers this truthfully only for a /shorts/ address, so ask with `short`. */
  portrait: boolean
}

export async function fetchOEmbed(id: string, short: boolean, f: typeof fetch = fetch): Promise<OEmbedInfo | null> {
  return oembed(short ? `https://www.youtube.com/shorts/${id}` : watchUrl(id), f)
}

export const fetchPlaylistTitle = async (id: string) => (await oembed(`https://www.youtube.com/playlist?list=${id}`))?.title

async function oembed(target: string, f: typeof fetch = fetch): Promise<OEmbedInfo | null> {
  try {
    const res = await f(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(target)}`)
    if (!res.ok) return null
    const d = (await res.json()) as { title?: string; author_name?: string; author_url?: string; width?: number; height?: number }
    if (!d.title) return null
    const handle = d.author_url?.split('/').filter(Boolean).pop()
    return { title: d.title, channel: d.author_name ?? 'Unknown channel', handle: handle?.startsWith('@') ? handle : undefined, portrait: (d.height ?? 0) > (d.width ?? 0) }
  } catch {
    return null
  }
}

export class ApiError extends Error {}

export interface ChannelInfo {
  id: string
  title: string
  thumbUrl?: string
  uploadsPlaylistId: string
  videoCount?: number
}

export interface PlaylistInfo {
  id: string
  title: string
  thumbUrl?: string
  itemCount?: number
}

const API = 'https://www.googleapis.com/youtube/v3'
export const MAX_ITEMS = 150

interface Thumbs {
  medium?: { url: string }
  default?: { url: string }
}

export class YouTubeApi {
  constructor(
    private key: string,
    private f: typeof fetch = fetch,
  ) {}

  private async get<T>(path: string, params: Record<string, string>): Promise<T> {
    const qs = new URLSearchParams({ ...params, key: this.key })
    let res: Response
    try {
      res = await this.f(`${API}/${path}?${qs}`)
    } catch {
      throw new ApiError('Could not reach YouTube. Check your internet connection.')
    }
    if (!res.ok) {
      let reason = ''
      try {
        reason = ((await res.json()) as { error?: { errors?: { reason?: string }[] } }).error?.errors?.[0]?.reason ?? ''
      } catch {
        /* ignore */
      }
      if (reason === 'quotaExceeded') throw new ApiError('Today’s YouTube API quota is used up. Try again tomorrow.')
      if (res.status === 400 || res.status === 403) throw new ApiError('YouTube did not accept the API key. Check it in Settings.')
      throw new ApiError(`YouTube returned an error (${res.status}).`)
    }
    return (await res.json()) as T
  }

  async resolveChannel(link: Extract<ParsedLink, { type: 'channel' }>): Promise<ChannelInfo | null> {
    const params: Record<string, string> = { part: 'snippet,contentDetails,statistics' }
    if (link.by === 'id') params.id = link.value
    else if (link.by === 'user') params.forUsername = link.value
    else params.forHandle = `@${link.value}`
    type R = { items?: { id: string; snippet: { title: string; thumbnails: Thumbs }; contentDetails: { relatedPlaylists: { uploads: string } }; statistics?: { videoCount?: string } }[] }
    const r = await this.get<R>('channels', params)
    const c = r.items?.[0]
    if (!c) return null
    return {
      id: c.id,
      title: c.snippet.title,
      thumbUrl: c.snippet.thumbnails.medium?.url ?? c.snippet.thumbnails.default?.url,
      uploadsPlaylistId: c.contentDetails.relatedPlaylists.uploads,
      videoCount: c.statistics?.videoCount ? Number(c.statistics.videoCount) : undefined,
    }
  }

  async playlistInfo(id: string): Promise<PlaylistInfo | null> {
    type R = { items?: { id: string; snippet: { title: string; thumbnails: Thumbs }; contentDetails?: { itemCount?: number } }[] }
    const r = await this.get<R>('playlists', { part: 'snippet,contentDetails', id })
    const p = r.items?.[0]
    return p ? { id: p.id, title: p.snippet.title, thumbUrl: p.snippet.thumbnails.medium?.url, itemCount: p.contentDetails?.itemCount } : null
  }

  /** Newest first, up to MAX_ITEMS ids. */
  async playlistVideoIds(playlistId: string, max = MAX_ITEMS): Promise<string[]> {
    type R = { nextPageToken?: string; items?: { contentDetails: { videoId: string } }[] }
    const ids: string[] = []
    let pageToken = ''
    while (ids.length < max) {
      const r = await this.get<R>('playlistItems', { part: 'contentDetails', playlistId, maxResults: '50', ...(pageToken ? { pageToken } : {}) })
      for (const it of r.items ?? []) ids.push(it.contentDetails.videoId)
      if (!r.nextPageToken) break
      pageToken = r.nextPageToken
    }
    return ids.slice(0, max)
  }

  /** Metadata for ids; drops videos that are private, live, or not allowed in embeds. */
  async videos(ids: string[], now = Date.now()): Promise<Video[]> {
    type R = {
      items?: {
        id: string
        snippet: { title: string; channelId: string; channelTitle: string; liveBroadcastContent?: string }
        contentDetails: { duration: string }
        status: { embeddable?: boolean; privacyStatus?: string }
      }[]
    }
    const out: Video[] = []
    for (let i = 0; i < ids.length; i += 50) {
      const r = await this.get<R>('videos', { part: 'snippet,contentDetails,status', id: ids.slice(i, i + 50).join(',') })
      for (const v of r.items ?? []) {
        if (v.status.embeddable === false || v.status.privacyStatus === 'private') continue
        if (v.snippet.liveBroadcastContent && v.snippet.liveBroadcastContent !== 'none') continue
        out.push({
          id: v.id,
          title: v.snippet.title,
          channelKey: v.snippet.channelId,
          channel: v.snippet.channelTitle,
          durationSec: parseIsoDuration(v.contentDetails.duration) ?? undefined,
          short: false,
          fetchedAt: now,
        })
      }
    }
    return out
  }

  /** Channel avatars keyed by channel id. */
  async avatars(channelIds: string[]): Promise<Record<string, string>> {
    type R = { items?: { id: string; snippet: { thumbnails: Thumbs } }[] }
    const out: Record<string, string> = {}
    const unique = [...new Set(channelIds)]
    for (let i = 0; i < unique.length; i += 50) {
      const r = await this.get<R>('channels', { part: 'snippet', id: unique.slice(i, i + 50).join(',') })
      for (const c of r.items ?? []) {
        const u = c.snippet.thumbnails.default?.url ?? c.snippet.thumbnails.medium?.url
        if (u) out[c.id] = u
      }
    }
    return out
  }
}
