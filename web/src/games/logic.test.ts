import { describe, expect, it } from 'vitest'
import { BASKETS, basketFor, CLOSE, feedQ, nextLevel, pathBoard, PATTERN_THINGS, patternQ, sortRound, SOUNDS, spin, startQ } from './logic'
import { blendRound, canJoin, EASY, HARD, joinSounds, TILES, VOWELS, CONSONANTS, WORDS, wordFor } from './blendLogic'
import { VOICE_LINES } from './voiceLines'

/** Small seeded generator, so a failure can be repeated. */
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const each = (fn: (level: number, r: () => number) => void) => {
  for (let level = 1; level <= 5; level++) for (let s = 0; s < 300; s++) fn(level, rng(s * 7 + level))
}
const soundOf = (w: string) => Object.keys(SOUNDS).find((s) => SOUNDS[s].includes(w))

describe('games ask questions that have exactly one right answer', () => {
  it('path: numbers stay in the spoken range and a spin never overshoots', () =>
    each((level, r) => {
      const { from, maxSpin } = pathBoard(level, r)
      expect(from).toBeGreaterThanOrEqual(1)
      expect(from + 9).toBeLessThanOrEqual(99)
      for (let left = 1; left < 10; left++) {
        const n = spin(left, maxSpin, r)
        expect(n >= 1 && n <= left && n <= maxSpin).toBe(true)
      }
    }))
  it('feed: the answer is offered once and makes ten', () =>
    each((level, r) => {
      const q = feedQ(level, r, 3)
      if (q.kind === 'give') return expect(q.n >= 1 && q.n <= 10 && q.n !== 3).toBe(true)
      expect(q.options).toHaveLength(3)
      expect(new Set(q.options).size).toBe(3)
      expect(q.options.filter((o) => o + q.have === 10)).toHaveLength(1)
    }))
  it('pattern: the missing thing follows from what is shown', () =>
    each((level, r) => {
      const q = patternQ(level, r)
      const shown = q.row.slice(0, q.gap)
      // The shortest repeat that explains everything shown must also give the answer.
      const len = [1, 2, 3, 4, 5].find((n) => shown.every((x, i) => i < n || x === shown[i - n]))!
      expect(q.row[q.gap]).toBe(q.row[q.gap - len])
      expect(new Set(q.options).size).toBe(q.options.length)
      expect(q.options).toContain(q.row[q.gap])
      expect(q.options.length).toBeGreaterThan(1)
    }))
  it('sort: one basket fits, and later levels do change the rule', () => {
    each((level, r) => {
      const round = sortRound(level, r)
      for (const { rule, thing } of round) expect(basketFor(rule, thing)).toBeGreaterThanOrEqual(0)
      if (level === 3 || level === 4) expect(new Set(round.map((x) => x.rule)).size).toBe(2)
      if (level < 3) expect(new Set(round.map((x) => x.rule)).size).toBe(1)
    })
    expect(basketFor('colour', { colour: 'blue', shape: 'heart' })).toBe(0)
    expect(basketFor('shape', { colour: 'blue', shape: 'heart' })).toBe(1)
    expect(BASKETS).toHaveLength(2)
  })
  it('start: one option shares the first sound; mix-ups only on the hard levels', () =>
    each((level, r) => {
      const q = startQ(level, r, ['m'])
      expect(q.answer).not.toBe(q.target)
      expect(q.options.filter((o) => soundOf(o) === q.sound)).toEqual([q.answer])
      expect(q.options).toHaveLength([2, 2, 3, 3, 4][level - 1])
      if (level < 4) expect(q.options.some((o) => soundOf(o) === CLOSE[q.sound])).toBe(false)
    }))
  it('level moves one step and stays between 1 and 5', () => {
    expect([nextLevel(1, 5, 5), nextLevel(5, 5, 5), nextLevel(3, 3, 5), nextLevel(3, 1, 5), nextLevel(1, 0, 5)]).toEqual([2, 5, 3, 2, 1])
  })
})

describe('blending', () => {
  it('the tray holds the word, and nothing else in it sounds the same', () =>
    each((level, r) => {
      for (const q of blendRound(level, r)) {
        for (const t of q.tiles) expect(q.tray).toContain(t)
        const extra = [...q.tray]
        for (const t of q.tiles) extra.splice(extra.indexOf(t), 1)
        expect(extra.length).toBeGreaterThan(0)
        expect(extra.filter((t) => q.tiles.some((x) => TILES[x] === TILES[t]))).toEqual([])
      }
    }))
  it('a word is known by its sounds, not its spelling', () => {
    expect(wordFor(['k', 'a', 't'])).toBe('cat')
    expect(wordFor(['d', 'u', 'c'])).toBe('duck')
    expect(wordFor(['t', 'a', 'c'])).toBeUndefined()
    const all = Object.keys(WORDS)
    expect(all.map((w) => wordFor(WORDS[w]))).toEqual(all)
  })
  it('rude mixes are never joined, and every word asked for is', () => {
    expect([['sh', 'i', 't'], ['f', 'u', 'c'], ['a', 's'], ['p', 'a', 's']].map(canJoin)).toEqual([false, false, false, false])
    expect(Object.values({ ...EASY, ...HARD }).every(canJoin)).toBe(true)
  })
  it('joined sounds are shorter than the sounds in a row, never clip, and have no hard edges', () => {
    const rate = 22050
    const tone = (sec: number) => Float32Array.from({ length: Math.round(sec * rate) }, (_, i) => 0.3 * Math.sin(i / 8))
    const out = joinSounds(['cons-s', 'short-a', 'stop-t'], [tone(0.3), tone(0.3), tone(0.15)], rate)
    expect(out.length / rate).toBeGreaterThan(0.45)
    expect(out.length / rate).toBeLessThan(0.65)
    expect(Math.max(...out.map(Math.abs))).toBeCloseTo(0.8, 2)
    expect(Math.abs(out[0]) + Math.abs(out[out.length - 1])).toBeLessThan(0.01)
  })
})

describe('every sound and picture is in the app', () => {
  const files = Object.keys(import.meta.glob(['/public/games/**/*.*'])).map((f) => f.replace('/public/games/', ''))
  const missing = (names: string[], dir: string, ext: string) => names.filter((k) => !files.includes(`${dir}/${k}.${ext}`))
  it('voice', () => expect(missing(Object.keys(VOICE_LINES), 'voice', 'mp3')).toEqual([]))
  it('phonics sounds', () => {
    expect(missing(Object.values(TILES), 'sounds', 'wav')).toEqual([])
    expect([...VOWELS, ...CONSONANTS].filter((t) => !TILES[t])).toEqual([])
  })
  it('pictures', () => expect(missing([...Object.values(SOUNDS).flat(), ...PATTERN_THINGS, ...Object.keys(WORDS), 'strawberry', 'tulip', 'candle'], 'pic', 'svg')).toEqual([]))
})
