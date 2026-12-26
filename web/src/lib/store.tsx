import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createPinRecord, type PinRecord } from './pin'
import { addBonus, addSeconds, localDateKey, remainingSeconds } from './timeLimit'
import { isShort } from './shortsClassifier'
import { purgeExpired } from './freshness'
import { demoVideos, DEMO_SHORT_IDS } from './demo'
import { addCatalogChannel, starterChannels, type CatalogChannel } from './catalog'
import { clearMedia, deleteMedia, tellTheme, useNative } from './native'
import { MAX_PROFILES, type AgeBand, type AppState, type Profile, type Source, type Theme, type Video } from './types'

const KEY = 'kidnook.v1'
const API_KEY_STORAGE = 'kidnook.apiKey'

const EMPTY: AppState = { version: 1, profiles: [], sources: [], videos: {}, usage: {}, settings: { theme: 'system' } }

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as AppState
    return parsed.version === 1 ? purgeExpired({ ...EMPTY, ...parsed }, Date.now()) : EMPTY
  } catch {
    return EMPTY
  }
}

export const uid = () => Math.random().toString(36).slice(2, 10)

export function videoIsShort(v: Video): boolean {
  return isShort({ fromShortsPath: v.short, override: v.kindOverride })
}

export interface ProfileInput {
  name: string
  color: string
  age: AgeBand
}

export function newProfile(input: ProfileInput): Profile {
  return { id: uid(), ...input, dailyLimitMin: 60, shortsEnabled: false, shortsPerSession: 10, autoplayNext: false }
}

interface Store {
  state: AppState
  apiKey: string
  setApiKey(key: string): void
  setPin(pin: string): Promise<void>
  addProfile(input: ProfileInput): Profile | null
  updateProfile(id: string, patch: Partial<Profile>): void
  removeProfile(id: string): void
  addSource(source: Omit<Source, 'id' | 'addedAt'>, videos: Video[]): void
  removeSource(id: string): void
  setSourceProfiles(id: string, profileIds: string[]): void
  setVideoKind(videoId: string, kind: 'short' | 'long'): void
  mergeVideos(videos: Video[]): void
  updateSource(id: string, patch: Partial<Source>): void
  setVideoDuration(videoId: string, sec: number): void
  addPlayedSeconds(profileId: string, sec: number): void
  addBonusMinutes(profileId: string, minutes: number): void
  toggleFavourite(profileId: string, videoId: string): void
  setTheme(theme: Theme): void
  loadDemo(): void
  /** Adds catalog channels (their verified example videos) for these children. Returns nothing; a no-op for ones already there. */
  addCatalogChannels(channels: CatalogChannel[], profileIds: string[], ids?: Record<string, string>, videoIds?: string[]): void
  resetAll(): void
  /** Approved videos for a child. */
  videosFor(profileId: string): Video[]
  remainingFor(profileId: string): number
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load)
  const [apiKey, setApiKeyState] = useState(() => localStorage.getItem(API_KEY_STORAGE) ?? '')

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [state])

  const phoneDark = useNative().dark
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const { theme } = state.settings
      const dark = theme === 'system' ? (phoneDark ?? query.matches) : theme === 'dark'
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
      tellTheme(dark)
    }
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [state.settings, phoneDark])

  const update = useCallback((fn: (s: AppState) => AppState) => setState(fn), [])

  const store = useMemo<Store>(() => {
    const today = () => localDateKey(new Date())
    const approvedIds = (s: AppState, profileId: string) => {
      const ids = new Set<string>()
      for (const src of s.sources) if (src.profileIds.includes(profileId)) src.videoIds.forEach((id) => ids.add(id))
      return ids
    }
    return {
      state,
      apiKey,
      setApiKey(key) {
        const k = key.trim()
        if (k) localStorage.setItem(API_KEY_STORAGE, k)
        else localStorage.removeItem(API_KEY_STORAGE)
        setApiKeyState(k)
      },
      async setPin(pin) {
        const rec: PinRecord = await createPinRecord(pin)
        update((s) => ({ ...s, pin: rec }))
      },
      addProfile(input) {
        if (state.profiles.length >= MAX_PROFILES) return null
        const p = newProfile(input)
        update((s) => ({ ...s, profiles: [...s.profiles, p] }))
        return p
      },
      updateProfile: (id, patch) => update((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
      removeProfile: (id) =>
        update((s) => ({
          ...s,
          profiles: s.profiles.filter((p) => p.id !== id),
          sources: s.sources.map((x) => ({ ...x, profileIds: x.profileIds.filter((pid) => pid !== id) })),
        })),
      addSource(source, videos) {
        update((s) => {
          const vids = { ...s.videos }
          for (const v of videos) vids[v.id] = { ...vids[v.id], ...v, kindOverride: vids[v.id]?.kindOverride }
          // The parent chose Shorts on purpose, so switch the reel on for those children (it is off by default).
          const wantsShorts = source.take === 'short' && videos.some((v) => v.short)
          const profiles = wantsShorts ? s.profiles.map((p) => (source.profileIds.includes(p.id) ? { ...p, shortsEnabled: true } : p)) : s.profiles
          return { ...s, profiles, videos: vids, sources: [...s.sources, { ...source, id: uid(), addedAt: Date.now() }] }
        })
      },
      removeSource: (id) => {
        state.sources.find((x) => x.id === id)?.videoIds.filter((v) => state.videos[v]?.local).forEach(deleteMedia)
        update((s) => {
          const sources = s.sources.filter((x) => x.id !== id)
          const used = new Set(sources.flatMap((x) => x.videoIds))
          const videos = Object.fromEntries(Object.entries(s.videos).filter(([vid]) => used.has(vid)))
          return { ...s, sources, videos }
        })
      },
      setSourceProfiles: (id, profileIds) => update((s) => ({ ...s, sources: s.sources.map((x) => (x.id === id ? { ...x, profileIds } : x)) })),
      updateSource: (id, patch) => update((s) => ({ ...s, sources: s.sources.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      setVideoKind: (videoId, kind) => update((s) => ({ ...s, videos: { ...s.videos, [videoId]: { ...s.videos[videoId], kindOverride: kind } } })),
      mergeVideos: (videos) =>
        update((s) => {
          const vids = { ...s.videos }
          for (const v of videos) vids[v.id] = { ...v, kindOverride: vids[v.id]?.kindOverride, avatarUrl: v.avatarUrl ?? vids[v.id]?.avatarUrl, handle: v.handle ?? vids[v.id]?.handle }
          return { ...s, videos: vids }
        }),
      setVideoDuration: (videoId, sec) =>
        update((s) => {
          const v = s.videos[videoId]
          // ponytail: first known length wins; a pre-roll ad reports its own short duration and must not overwrite it
          if (!v || v.durationSec || sec <= 0) return s
          return { ...s, videos: { ...s.videos, [videoId]: { ...v, durationSec: Math.round(sec) } } }
        }),
      addPlayedSeconds: (profileId, sec) => update((s) => ({ ...s, usage: { ...s.usage, [profileId]: addSeconds(s.usage[profileId], today(), sec) } })),
      addBonusMinutes: (profileId, minutes) => update((s) => ({ ...s, usage: { ...s.usage, [profileId]: addBonus(s.usage[profileId], today(), minutes) } })),
      toggleFavourite: (profileId, videoId) =>
        update((s) => ({
          ...s,
          profiles: s.profiles.map((p) => {
            if (p.id !== profileId) return p
            const fav = p.favourites ?? []
            return { ...p, favourites: fav.includes(videoId) ? fav.filter((x) => x !== videoId) : [...fav, videoId] }
          }),
        })),
      setTheme: (theme) => update((s) => ({ ...s, settings: { ...s.settings, theme } })),
      addCatalogChannels(channels, profileIds, ids = {}, videoIds) {
        const now = Date.now()
        update((s) => channels.reduce((acc, c) => addCatalogChannel(acc, c, profileIds, now, ids[c.handle] ?? uid(), videoIds), s))
      },
      loadDemo() {
        const now = Date.now()
        update((s) => {
          const profileIds = s.profiles.map((p) => p.id)
          const oldTitles = ['Sample videos', 'Sample Shorts', 'Starter pack: songs and science', 'Starter Shorts']
          let next: AppState = { ...s, sources: s.sources.filter((x) => !oldTitles.includes(x.title)) }
          next = starterChannels().reduce((acc, c) => addCatalogChannel(acc, c, profileIds, now, uid()), next)
          const vids = { ...next.videos }
          for (const v of demoVideos(now)) vids[v.id] = { ...v, durationSec: vids[v.id]?.durationSec ?? v.durationSec }
          const shorts: Source = { id: uid(), type: 'playlist', title: 'Starter Shorts', videoIds: DEMO_SHORT_IDS, profileIds, take: 'short', addedAt: now, fetchedAt: now }
          return { ...next, videos: vids, sources: [...next.sources, shorts], profiles: next.profiles.map((p) => ({ ...p, shortsEnabled: true })) }
        })
      },
      resetAll() {
        localStorage.removeItem(KEY)
        clearMedia()
        setState(EMPTY)
      },
      videosFor(profileId) {
        const ids = approvedIds(state, profileId)
        return [...ids].map((id) => state.videos[id]).filter((v): v is Video => !!v && !v.stale)
      },
      remainingFor(profileId) {
        const p = state.profiles.find((x) => x.id === profileId)
        return p ? remainingSeconds(p.dailyLimitMin, state.usage[profileId], today()) : 0
      },
    }
  }, [state, apiKey, update])

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useStore(): Store {
  const s = useContext(Ctx)
  if (!s) throw new Error('StoreProvider missing')
  return s
}
