import { describe, expect, it } from 'vitest'
import { CATALOG_CATEGORIES, CATALOG_CHANNELS, addCatalogChannel, catalogKey, filterChannels, starterChannels } from './catalog'
import type { AppState } from './types'

const empty: AppState = { version: 1, profiles: [], sources: [], videos: {}, usage: {}, settings: { theme: 'light' } }
const ch = CATALOG_CHANNELS[0]

describe('filterChannels', () => {
  it('returns everything with no filter', () => expect(filterChannels(CATALOG_CHANNELS, {})).toHaveLength(CATALOG_CHANNELS.length))
  it('filters by category', () => {
    const r = filterChannels(CATALOG_CHANNELS, { category: 'maths' })
    expect(r.length).toBeGreaterThan(0)
    expect(r.every((c) => c.categories.includes('maths'))).toBe(true)
  })
  it('combines category, age and language', () => {
    const r = filterChannels(CATALOG_CHANNELS, { category: 'urdu', age: '6-8', lang: 'ur' })
    expect(r.every((c) => c.categories.includes('urdu') && c.ages.includes('6-8') && c.languages.includes('ur'))).toBe(true)
  })
  it('every category has at least one channel', () => {
    for (const cat of CATALOG_CATEGORIES) expect(filterChannels(CATALOG_CHANNELS, { category: cat.id }).length).toBeGreaterThan(0)
  })
  it('gives nothing for an impossible mix', () => expect(filterChannels(CATALOG_CHANNELS, { category: 'coding-tech', lang: 'xx' })).toEqual([]))
})

describe('addCatalogChannel', () => {
  it('adds one source and its videos for the chosen children', () => {
    const s = addCatalogChannel(empty, ch, ['a', 'b'], 1000, 'src1')
    expect(s.sources).toHaveLength(1)
    expect(s.sources[0]).toMatchObject({ id: 'src1', catalogHandle: ch.handle, profileIds: ['a', 'b'], categories: ch.categories })
    expect(s.sources[0].videoIds).toEqual(ch.videos.map((v) => v.id))
    for (const v of ch.videos) expect(s.videos[v.id]).toMatchObject({ channelKey: catalogKey(ch), short: v.short, channel: ch.name })
  })
  it('marks Shorts as short', () => {
    const withShort = CATALOG_CHANNELS.find((c) => c.videos.some((v) => v.short))!
    const s = addCatalogChannel(empty, withShort, ['a'], 1, 'x')
    const id = withShort.videos.find((v) => v.short)!.id
    expect(s.videos[id].short).toBe(true)
  })
  it('adding twice only widens the audience', () => {
    const once = addCatalogChannel(empty, ch, ['a'], 1, 's1')
    const twice = addCatalogChannel(once, ch, ['b'], 2, 's2')
    expect(twice.sources).toHaveLength(1)
    expect(twice.sources[0].profileIds).toEqual(['a', 'b'])
  })
  it('adds only the ticked videos, and editing replaces the list', () => {
    const keep = [ch.videos[0].id, ch.videos[1].id]
    const s = addCatalogChannel(empty, ch, ['a'], 1, 's1', keep)
    expect(s.sources[0].videoIds).toEqual(keep)
    expect(Object.keys(s.videos).sort()).toEqual([...keep].sort())
    const edited = addCatalogChannel(s, ch, ['b'], 2, 's2', [ch.videos[0].id])
    expect(edited.sources).toHaveLength(1)
    expect(edited.sources[0]).toMatchObject({ videoIds: [ch.videos[0].id], profileIds: ['b'] })
  })
  it('keeps a parent’s long/short override on a video already known', () => {
    const id = ch.videos[0].id
    const s0: AppState = { ...empty, videos: { [id]: { id, title: 't', channel: 'c', channelKey: 'c', short: false, fetchedAt: 0, kindOverride: 'short' } } }
    expect(addCatalogChannel(s0, ch, ['a'], 1, 'x').videos[id].kindOverride).toBe('short')
  })
})

describe('starterChannels', () => {
  const s = starterChannels()
  it('has at least 4 Shorts so the reel works', () => expect(s.flatMap((c) => c.videos).filter((v) => v.short).length).toBeGreaterThanOrEqual(4))
  it('drops Cocomelon and Pinkfong', () => expect(s.some((c) => /cocomelon|pinkfong/i.test(c.name))).toBe(false))
  it('covers every category', () => {
    for (const cat of CATALOG_CATEGORIES) expect(s.some((c) => c.categories.includes(cat.id))).toBe(true)
  })
})
