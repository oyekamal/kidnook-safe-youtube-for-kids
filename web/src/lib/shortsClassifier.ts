/** Decides whether a video belongs on the long-video shelf or in the Shorts reel. */

export const SHORTS_MAX_SECONDS = 180

export interface KindEvidence {
  /** The parent pasted a /shorts/ID link. */
  fromShortsPath?: boolean
  /** Length in seconds, when known (Data API or the player). */
  durationSec?: number | null
  /** Parent's manual choice. Always wins. */
  override?: 'short' | 'long' | null
}

export function isShort(e: KindEvidence): boolean {
  if (e.override) return e.override === 'short'
  if (e.fromShortsPath) return true
  if (typeof e.durationSec === 'number' && e.durationSec > 0) return e.durationSec <= SHORTS_MAX_SECONDS
  return false
}

/** Parses an ISO 8601 duration such as PT1H2M3S or P0DT45S into seconds. */
export function parseIsoDuration(iso: string | undefined): number | null {
  if (!iso) return null
  const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(iso)
  if (!m) return null
  const [, d, h, min, s] = m.map((x) => (x ? Number(x) : 0))
  return d * 86400 + h * 3600 + min * 60 + s
}
