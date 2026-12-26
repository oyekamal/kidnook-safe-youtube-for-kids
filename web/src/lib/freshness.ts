/** The 30-day rule: YouTube API data may be cached for at most 30 days, then refreshed or deleted. */
import type { AppState, Video } from './types'

export const DAY_MS = 86_400_000
export const REFRESH_AFTER_MS = DAY_MS
export const MAX_AGE_MS = 30 * DAY_MS

export function isExpired(v: Pick<Video, 'fetchedAt' | 'local'>, now: number): boolean {
  return !v.local && now - v.fetchedAt > MAX_AGE_MS
}

/** Deletes cached metadata older than 30 days. The video id stays (the parent gave it to us); the rest is wiped. */
export function purgeExpired(state: AppState, now: number): AppState {
  let changed = false
  const videos: Record<string, Video> = {}
  for (const [id, v] of Object.entries(state.videos)) {
    if (isExpired(v, now) && !v.stale) {
      changed = true
      videos[id] = { id, title: '', channelKey: v.channelKey, channel: '', fetchedAt: v.fetchedAt, stale: true, kindOverride: v.kindOverride, short: v.short }
    } else videos[id] = v
  }
  return changed ? { ...state, videos } : state
}

export function sourcesDueForRefresh(state: AppState, now: number) {
  return state.sources.filter((s) => s.type !== 'video' && s.ref && now - s.fetchedAt > REFRESH_AFTER_MS)
}
