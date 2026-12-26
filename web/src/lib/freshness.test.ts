import { describe, expect, it } from 'vitest'
import { DAY_MS, purgeExpired, sourcesDueForRefresh } from './freshness'
import type { AppState } from './types'

const base = (over: Partial<AppState> = {}): AppState => ({ version: 1, profiles: [], sources: [], videos: {}, usage: {}, settings: { theme: 'light' }, ...over })
const NOW = 100 * DAY_MS

describe('30-day rule', () => {
  it('wipes metadata older than 30 days and marks it stale', () => {
    const s = base({ videos: { a: { id: 'a', title: 'Old', channelKey: 'c', channel: 'Chan', fetchedAt: NOW - 31 * DAY_MS, short: false }, b: { id: 'b', title: 'New', channelKey: 'c', channel: 'Chan', fetchedAt: NOW - 29 * DAY_MS, short: false } } })
    const out = purgeExpired(s, NOW)
    expect(out.videos.a).toMatchObject({ stale: true, title: '', channel: '' })
    expect(out.videos.b.title).toBe('New')
  })
  it('never expires a file the parent picked', () => {
    const s = base({ videos: { a: { id: 'local-a', title: 'Eid', channelKey: 'c', channel: 'Ours', fetchedAt: 0, short: false, local: true } } })
    expect(purgeExpired(s, NOW)).toBe(s)
  })
  it('returns the same object when nothing expired', () => {
    const s = base({ videos: { b: { id: 'b', title: 'New', channelKey: 'c', channel: 'Chan', fetchedAt: NOW, short: false } } })
    expect(purgeExpired(s, NOW)).toBe(s)
  })
  it('lists channel and playlist sources not refreshed for a day', () => {
    const src = (id: string, age: number, type: 'channel' | 'video') => ({ id, type, title: id, videoIds: [], profileIds: [], take: 'both' as const, ref: { channelId: 'x' }, addedAt: 0, fetchedAt: NOW - age })
    const s = base({ sources: [src('a', 2 * DAY_MS, 'channel'), src('b', 1000, 'channel'), src('c', 9 * DAY_MS, 'video')] })
    expect(sourcesDueForRefresh(s, NOW).map((x) => x.id)).toEqual(['a'])
  })
})
