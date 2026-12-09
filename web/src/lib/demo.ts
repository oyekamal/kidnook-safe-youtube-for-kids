/**
 * Verified Sesame Street Shorts for the starter set (its long videos come from the catalog).
 * Every id below was checked with YouTube's oEmbed endpoint (HTTP 200) on 2026-12-06, and every
 * title and channel name is exactly what oEmbed returned. All come from official children's
 * education and entertainment channels. Durations were read from the player on 2026-12-06 (the player reports them again on every play).
 */
import type { Video } from './types'

interface DemoRow {
  id: string
  short: boolean
  title: string
  channel: string
  handle: string
  dur: number
}

const ROWS: DemoRow[] = [
  { id: 'u5QHXd4up2Y', short: true, title: 'Sing the ABCs with Elmo! #sesamestreet', channel: 'Sesame Street', handle: '@SesameStreet', dur: 69 },
  { id: 'u4heMK_sB7o', short: true, title: 'Elmo\'s Number of the Day is 3! #sesamestreet', channel: 'Sesame Street', handle: '@SesameStreet', dur: 60 },
  { id: 'r65hiAj3k94', short: true, title: 'Counting Songs with Elmo! #sesamestreet', channel: 'Sesame Street', handle: '@SesameStreet', dur: 173 },
  { id: 'nt9QGX4sUH4', short: true, title: 'Animals on the Farm! 🐄 🐔 🐎 #sesamestreet', channel: 'Sesame Street', handle: '@SesameStreet', dur: 90 },
  { id: 'nq5rzG-LnSg', short: true, title: 'Peek-a-Boo Elmo! #sesamestreet', channel: 'Sesame Street', handle: '@SesameStreet', dur: 9 },
  { id: 'p-h9HwHprRA', short: true, title: 'Elmo\'s Butterfly Friend 🦋 #sesamestreet', channel: 'Sesame Street', handle: '@SesameStreet', dur: 105 },
  { id: 'oFolQoI7xmM', short: true, title: 'Puppies in the Park with Elmo! #sesamestreet', channel: 'Sesame Street', handle: '@SesameStreet', dur: 85 },
]

const key = (r: DemoRow) => r.handle.toLowerCase().replace(/[^a-z0-9]/g, '')

export function demoVideos(now: number): Video[] {
  return ROWS.map((r) => ({
    id: r.id,
    title: r.title,
    channel: r.channel,
    channelKey: key(r),
    handle: r.handle,
    short: r.short,
    durationSec: r.dur,
    fetchedAt: now,
  }))
}

export const DEMO_SHORT_IDS = ROWS.filter((r) => r.short).map((r) => r.id)
