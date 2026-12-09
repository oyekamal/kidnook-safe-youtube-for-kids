/**
 * Daily watch time. Seconds only count while the player says it is PLAYING.
 * Pure functions plus a tiny counter so it can be tested with a fake clock.
 */

/** One clock interval is never allowed to add more than this: a sleeping tab must not count. */
export const MAX_TICK_MS = 2500

export class PlayCounter {
  private playing = false
  private last = 0
  private carryMs = 0

  /** Player state changed. Returns whole seconds earned since the last call. */
  setPlaying(playing: boolean, nowMs: number): number {
    const earned = this.tick(nowMs)
    this.playing = playing
    this.last = nowMs
    return earned
  }

  /** Call about once a second. Returns whole seconds earned since the last call. */
  tick(nowMs: number): number {
    if (!this.playing) {
      this.last = nowMs
      return 0
    }
    const delta = Math.min(Math.max(nowMs - this.last, 0), MAX_TICK_MS)
    this.last = nowMs
    this.carryMs += delta
    const whole = Math.floor(this.carryMs / 1000)
    this.carryMs -= whole * 1000
    return whole
  }

  get isPlaying(): boolean {
    return this.playing
  }
}

export interface DayUsage {
  /** Local date, YYYY-MM-DD. */
  date: string
  seconds: number
  /** Extra seconds a parent added today. */
  bonusSeconds: number
}

export function localDateKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

/** Usage for today. A record from an earlier day counts as zero. */
export function usageFor(usage: DayUsage | undefined, today: string): DayUsage {
  return usage && usage.date === today ? usage : { date: today, seconds: 0, bonusSeconds: 0 }
}

export function addSeconds(usage: DayUsage | undefined, today: string, seconds: number): DayUsage {
  const u = usageFor(usage, today)
  return { ...u, seconds: u.seconds + seconds }
}

export function addBonus(usage: DayUsage | undefined, today: string, minutes: number): DayUsage {
  const u = usageFor(usage, today)
  return { ...u, bonusSeconds: u.bonusSeconds + minutes * 60 }
}

export function remainingSeconds(limitMinutes: number, usage: DayUsage | undefined, today: string): number {
  const u = usageFor(usage, today)
  return Math.max(0, limitMinutes * 60 + u.bonusSeconds - u.seconds)
}
