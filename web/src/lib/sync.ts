import { useEffect } from 'react'
import { isShort } from './shortsClassifier'
import { sourcesDueForRefresh, DAY_MS, MAX_AGE_MS } from './freshness'
import { fetchOEmbed, YouTubeApi } from './youtube'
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

const OEMBED_REFRESH_MS = 20 * DAY_MS

/**
 * Once per app start: refresh channel and playlist sources older than a day (needs a key),
 * and re-fetch oEmbed data for single videos older than 20 days, so nothing reaches the 30-day limit.
 */
export function useBackgroundRefresh() {
  const { state, apiKey, updateSource, mergeVideos } = useStore()
  useEffect(() => {
    let cancelled = false
    const now = Date.now()
    ;(async () => {
      if (apiKey) {
        const api = new YouTubeApi(apiKey)
        for (const src of sourcesDueForRefresh(state, now)) {
          try {
            const { ids, videos } = await syncList(api, src.ref?.playlistId ?? '', src.take)
            if (cancelled) return
            mergeVideos(videos)
            updateSource(src.id, { videoIds: ids, fetchedAt: Date.now() })
          } catch {
            /* keep the old list; the 30-day purge handles anything that never refreshes */
          }
        }
      }
      const viaApi = new Set(state.sources.filter((s) => s.ref).flatMap((s) => s.videoIds))
      for (const v of Object.values(state.videos)) {
        const age = now - v.fetchedAt
        if (viaApi.has(v.id) || (age < OEMBED_REFRESH_MS && !v.stale) || age > MAX_AGE_MS * 20) continue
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
