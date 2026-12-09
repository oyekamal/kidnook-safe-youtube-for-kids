import raw from '../data/catalog.json'
import type { AppState, Source, Video } from './types'

export interface CatalogCategory { id: string; label: string; labelUr: string; emoji: string }
export interface CatalogVideo { id: string; title: string; short: boolean; author: string }
export interface CatalogChannel {
  name: string
  handle: string
  url: string
  categories: string[]
  ages: string[]
  languages: string[]
  why: string
  caution?: string
  videos: CatalogVideo[]
}

export const CATALOG_CATEGORIES = raw.categories as CatalogCategory[]
export const CATALOG_CHANNELS = raw.channels as CatalogChannel[]
export const CRITERIA_URL = 'https://github.com/oyekamal/kidnook-safe-youtube-for-kids/blob/main/docs/research/channel-catalog.md'
export const AGE_BANDS = ['3-5', '6-8', '9-12'] as const
export const LANG_LABEL: Record<string, string> = { en: 'English', ur: 'Urdu' }

export const categoryLabel = (id: string) => CATALOG_CATEGORIES.find((c) => c.id === id)?.label ?? id

export interface CatalogFilter { category?: string; age?: string; lang?: string }

export function filterChannels(channels: CatalogChannel[], f: CatalogFilter): CatalogChannel[] {
  return channels.filter((c) => (!f.category || c.categories.includes(f.category)) && (!f.age || c.ages.includes(f.age)) && (!f.lang || c.languages.includes(f.lang)))
}

export const catalogKey = (c: CatalogChannel) => c.handle.toLowerCase().replace(/[^a-z0-9]/g, '')

export function catalogVideos(c: CatalogChannel, now: number): Video[] {
  return c.videos.map((v) => ({ id: v.id, title: v.title, channel: c.name, channelKey: catalogKey(c), handle: c.handle, short: v.short, fetchedAt: now }))
}

/**
 * Adds a catalog channel's verified example videos to a shelf, grouped under that channel.
 * `videoIds` is the parent's ticked subset; with it an already-added channel is edited to exactly that
 * list and those children. Without it, adding again only widens the list of children.
 */
export function addCatalogChannel(state: AppState, c: CatalogChannel, profileIds: string[], now: number, id: string, videoIds?: string[]): AppState {
  const picked = videoIds ? c.videos.filter((v) => videoIds.includes(v.id)) : c.videos
  const have = state.sources.find((s) => s.catalogHandle === c.handle)
  const videos = { ...state.videos }
  if (have && !videoIds) {
    const ids = [...new Set([...have.profileIds, ...profileIds])]
    return { ...state, sources: state.sources.map((s) => (s === have ? { ...s, profileIds: ids } : s)) }
  }
  for (const v of catalogVideos({ ...c, videos: picked }, now)) videos[v.id] = { ...videos[v.id], ...v, kindOverride: videos[v.id]?.kindOverride }
  const ids = picked.map((v) => v.id)
  if (have) return { ...state, videos, sources: state.sources.map((s) => (s === have ? { ...s, videoIds: ids, profileIds } : s)) }
  const source: Source = {
    id, type: 'channel', title: c.name, videoIds: ids, profileIds, take: 'both',
    addedAt: now, fetchedAt: now, catalogHandle: c.handle, categories: c.categories,
  }
  return { ...state, videos, sources: [...state.sources, source] }
}

/** The starter set: two channels per category (kid-aged first), plus every channel that has a Short. */
export function starterChannels(channels: CatalogChannel[] = CATALOG_CHANNELS): CatalogChannel[] {
  const out = new Map<string, CatalogChannel>()
  for (const cat of CATALOG_CATEGORIES) {
    const inCat = filterChannels(channels, { category: cat.id })
    const young = inCat.filter((c) => c.ages.includes('3-5') || c.ages.includes('6-8'))
    for (const c of [...young, ...inCat].slice(0, 2)) out.set(c.handle, c)
  }
  for (const c of channels) if (c.videos.some((v) => v.short)) out.set(c.handle, c)
  return [...out.values()]
}
