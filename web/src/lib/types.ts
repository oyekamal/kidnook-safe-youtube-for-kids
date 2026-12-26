import type { PinRecord } from './pin'
import type { DayUsage } from './timeLimit'

export type AgeBand = 'little' | 'big'

export interface Profile {
  id: string
  name: string
  /** Avatar colour, a key of AVATAR_COLORS. */
  color: string
  age: AgeBand
  dailyLimitMin: number
  shortsEnabled: boolean
  shortsPerSession: number
  autoplayNext: boolean
  /** Video ids this child hearted. Local only: nothing is sent to YouTube. */
  favourites?: string[]
  /** Learning games on or off. Missing means on. */
  games?: boolean
  /** How hard each game is for this child, 1 to 5. */
  levels?: Record<string, number>
}

export interface Video {
  id: string
  title: string
  /** Stable key for grouping into a channel page (channel id when known, else the name). */
  channelKey: string
  channel: string
  handle?: string
  avatarUrl?: string
  durationSec?: number
  /** Decided once when added: a /shorts/ link, or a length of 180 s or less from the Data API. */
  short: boolean
  /** Parent's manual long/short choice. Wins over `short`. */
  kindOverride?: 'short' | 'long'
  /** When the metadata above was fetched. Used for the 30-day rule. */
  fetchedAt: number
  /** A file the parent picked from the phone, not YouTube: no 30-day rule, plays offline. */
  local?: boolean
  /** Metadata expired (older than 30 days) and was deleted; hidden until refreshed. */
  stale?: boolean
}

export type SourceType = 'video' | 'channel' | 'playlist'

export interface Source {
  id: string
  type: SourceType
  title: string
  thumbUrl?: string
  videoIds: string[]
  profileIds: string[]
  /** For channels and playlists: what the parent asked to take. */
  take: 'long' | 'short' | 'both'
  /** How to refresh it (needs an API key). */
  ref?: { playlistId?: string; channelId?: string }
  addedAt: number
  fetchedAt: number
  /** Set when this came from the vetted catalog: the channel handle, and its categories. */
  catalogHandle?: string
  categories?: string[]
}

/** `system` follows the phone. */
export type Theme = 'system' | 'light' | 'dark'

export interface Settings {
  theme: Theme
}

export interface AppState {
  version: 1
  pin?: PinRecord
  profiles: Profile[]
  sources: Source[]
  videos: Record<string, Video>
  usage: Record<string, DayUsage>
  settings: Settings
}

/** The `color` key on a profile also picks the animal face, so one choice sets both. */
export const AVATAR_COLORS: Record<string, { bg: string; fg: string; label: string; animal: Animal }> = {
  blue: { bg: '#1F6FB5', fg: '#FFFFFF', label: 'Cat', animal: 'cat' },
  green: { bg: '#0F7B3F', fg: '#FFFFFF', label: 'Frog', animal: 'frog' },
  yellow: { bg: '#F2B63C', fg: '#1B1F2A', label: 'Owl', animal: 'owl' },
  turquoise: { bg: '#8FDCEE', fg: '#14323A', label: 'Bunny', animal: 'bunny' },
  coral: { bg: '#D6455A', fg: '#FFFFFF', label: 'Fox', animal: 'fox' },
  violet: { bg: '#6B54C4', fg: '#FFFFFF', label: 'Bear', animal: 'bear' },
}
export type Animal = 'cat' | 'frog' | 'owl' | 'bunny' | 'fox' | 'bear'

export const MAX_PROFILES = 4
