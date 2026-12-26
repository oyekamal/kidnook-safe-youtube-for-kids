import { useEffect } from 'react'
import { isShort } from './shortsClassifier'
import { sourcesDueForRefresh, DAY_MS, MAX_AGE_MS } from './freshness'
import { fetchOEmbed, MAX_ITEMS, YouTubeApi } from './youtube'
import { useStore } from './store'
import type { Video } from './types'

export type Take = 'long' | 'short' | 'both'

/** Walks a playlist (a channel's uploads playlist is one), loads metadata, applies the long/short choice. */
export async function syncList(api: YouTubeApi, playlistId: string, take: Take): Promise<{ ids: string[]; videos: Video[] }> {
  const rawIds = await api.playlistVideoIds(playlistId)
  const videos = await api.videos(rawIds)
  const avatars = await api.avatars(videos.map((v) => v.channelKey))
  const wanted = videos
    .map((v) => ({ ...v, short: isShort({ durationSec: v.durationSec }), avatarUrl: avatars[v.channelKey] }))
    .filter((v) => take === 'both' || (take === 'short' ? v.short : !v.short))
  return { ids: wanted.map((v) => v.id), videos: wanted }
}

/** The same without an API key: the official player lists the ids, oEmbed gives each title. `onProgress` gets 0 to 1. */
export async function describeVideos(ids: string[], onProgress?: (done: number, total: number) => void): Promise<Video[]> {
  const list = [...new Set(ids)].slice(0, MAX_ITEMS)
  const out: (Video | null)[] = Array(list.length).fill(null)
  let next = 0
  let done = 0
  const worker = async () => {
    while (next < list.length) {
      const i = next++
      const info = await fetchOEmbed(list[i], true)
      if (info) out[i] = { id: list[i], title: info.title, channelKey: nameKey(info.channel), channel: info.channel, handle: info.handle, short: info.portrait, fetchedAt: Date.now() }
      onProgress?.(++done, list.length)
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker))
  return out.filter((v): v is Video => !!v)
}

export const nameKey = (channel: string) => channel.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') || 'unknown'

const OEMBED_REFRESH_MS = 20 * DAY_MS

/**
 * Once per app start: refresh what we know about approved videos in channels and playlists older than a day (needs a key),
 * and re-fetch oEmbed data for single videos older than 20 days, so nothing reaches the 30-day limit.
 * A refresh never adds a video: only the parent's ticks do.
 */
export function useBackgroundRefresh() {
  const { state, apiKey, updateSource, mergeVideos } = useStore()
  useEffect(() => {
    let cancelled = false
    const now = Date.now()
    const fresh = new Set<string>()
    ;(async () => {
      if (apiKey) {
        const api = new YouTubeApi(apiKey)
        for (const src of sourcesDueForRefresh(state, now)) {
          try {
            const videos = await api.videos(src.videoIds)
            if (cancelled) return
            mergeVideos(videos.map((v) => ({ ...v, short: isShort({ durationSec: v.durationSec }) })))
            videos.forEach((v) => fresh.add(v.id))
            updateSource(src.id, { fetchedAt: Date.now() })
          } catch {
            /* keep the old list; the 30-day purge handles anything that never refreshes */
          }
        }
      }
      for (const v of Object.values(state.videos)) {
        const age = now - v.fetchedAt
        if (v.local || fresh.has(v.id) || (age < OEMBED_REFRESH_MS && !v.stale) || age > MAX_AGE_MS * 20) continue
        const info = await fetchOEmbed(v.id, v.short)
        if (cancelled) return
        if (info) mergeVideos([{ ...v, title: info.title, channel: info.channel, handle: info.handle ?? v.handle, stale: false, fetchedAt: Date.now() }])
      }
    })()
    return () => {
      cancelled = true
    }
    // Once per start on purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
