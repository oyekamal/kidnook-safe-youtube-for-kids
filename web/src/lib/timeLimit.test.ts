import { describe, expect, it } from 'vitest'
import { PlayCounter, addBonus, addSeconds, localDateKey, remainingSeconds, usageFor } from './timeLimit'

describe('PlayCounter', () => {
  it('counts only while playing', () => {
    const c = new PlayCounter()
    expect(c.tick(1000)).toBe(0)
    c.setPlaying(true, 2000)
    let total = 0
    for (let t = 3000; t <= 7000; t += 1000) total += c.tick(t)
    expect(total).toBe(5)
    total += c.setPlaying(false, 7000)
    expect(c.tick(60000)).toBe(0)
    expect(total).toBe(5)
  })

  it('does not count paused or buffering time', () => {
    const c = new PlayCounter()
    c.setPlaying(true, 0)
    let total = 0
    for (let t = 1000; t <= 3000; t += 1000) total += c.tick(t) // 3 s of play
    total += c.setPlaying(false, 3000) // paused
    for (let t = 4000; t <= 30000; t += 1000) total += c.tick(t) // 27 s paused
    c.setPlaying(true, 30000)
    for (let t = 31000; t <= 32000; t += 1000) total += c.tick(t) // 2 more s
    expect(total).toBe(5)
  })

  it('ignores gaps from a sleeping tab', () => {
    const c = new PlayCounter()
    c.setPlaying(true, 0)
    expect(c.tick(600_000)).toBeLessThanOrEqual(2)
  })

  it('carries sub-second remainders instead of losing them', () => {
    const c = new PlayCounter()
    c.setPlaying(true, 0)
    let total = 0
    for (let t = 500; t <= 3000; t += 500) total += c.tick(t)
    expect(total).toBe(3)
  })
})

describe('daily usage', () => {
  it('computes remaining time against the limit', () => {
    const u = addSeconds(undefined, '2026-12-06', 600)
    expect(remainingSeconds(60, u, '2026-12-06')).toBe(3000)
    expect(remainingSeconds(10, u, '2026-12-06')).toBe(0)
  })

  it('never goes below zero', () => {
    expect(remainingSeconds(1, { date: 'd', seconds: 999, bonusSeconds: 0 }, 'd')).toBe(0)
  })

  it('starts fresh on a new day', () => {
    const u = { date: '2026-12-05', seconds: 3600, bonusSeconds: 300 }
    expect(usageFor(u, '2026-12-06')).toEqual({ date: '2026-12-06', seconds: 0, bonusSeconds: 0 })
    expect(remainingSeconds(60, u, '2026-12-06')).toBe(3600)
  })

  it('a parent can add 5 minutes', () => {
    let u = addSeconds(undefined, 'd', 3600)
    expect(remainingSeconds(60, u, 'd')).toBe(0)
    u = addBonus(u, 'd', 5)
    expect(remainingSeconds(60, u, 'd')).toBe(300)
  })

  it('formats local dates', () => {
    expect(localDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
  })
})
