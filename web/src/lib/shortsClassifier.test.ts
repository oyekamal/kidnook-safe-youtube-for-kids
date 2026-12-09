import { describe, expect, it } from 'vitest'
import { isShort, parseIsoDuration } from './shortsClassifier'

describe('isShort', () => {
  it('a /shorts/ link is a Short whatever the length', () => {
    expect(isShort({ fromShortsPath: true, durationSec: 400 })).toBe(true)
  })
  it('180 seconds or less is a Short, 181 is not', () => {
    expect(isShort({ durationSec: 180 })).toBe(true)
    expect(isShort({ durationSec: 181 })).toBe(false)
    expect(isShort({ durationSec: 42 })).toBe(true)
  })
  it('unknown length is treated as a long video', () => {
    expect(isShort({})).toBe(false)
    expect(isShort({ durationSec: null })).toBe(false)
    expect(isShort({ durationSec: 0 })).toBe(false)
  })
  it('the parent override always wins', () => {
    expect(isShort({ override: 'long', fromShortsPath: true, durationSec: 20 })).toBe(false)
    expect(isShort({ override: 'short', durationSec: 900 })).toBe(true)
  })
})

describe('parseIsoDuration', () => {
  it.each([
    ['PT45S', 45],
    ['PT3M', 180],
    ['PT1H2M3S', 3723],
    ['P0DT0H1M0S', 60],
    ['P1DT1S', 86401],
  ])('%s', (iso, sec) => expect(parseIsoDuration(iso)).toBe(sec))
  it('returns null for junk', () => {
    expect(parseIsoDuration('abc')).toBeNull()
    expect(parseIsoDuration(undefined)).toBeNull()
  })
})
