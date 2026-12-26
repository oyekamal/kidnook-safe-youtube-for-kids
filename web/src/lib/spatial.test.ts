import { describe, expect, it } from 'vitest'
import { nearest, type Box } from './spatial'

const at = (col: number, row: number): Box => ({ left: col * 100, top: row * 100, right: col * 100 + 80, bottom: row * 100 + 80 })

describe('nearest', () => {
  const grid = [at(0, 0), at(1, 0), at(2, 0), at(0, 1), at(1, 1), at(2, 1)]
  it('moves to the direct neighbour', () => {
    expect(nearest(at(0, 0), grid.slice(1), 'ArrowRight')).toBe(0)
    expect(grid[nearest(at(1, 0), grid, 'ArrowDown')]).toEqual(at(1, 1))
    expect(grid[nearest(at(2, 1), grid, 'ArrowUp')]).toEqual(at(2, 0))
  })
  it('stays put at an edge instead of jumping rows', () => {
    expect(nearest(at(2, 0), grid.filter((b) => b.left !== 200 || b.top !== 0), 'ArrowRight')).toBe(-1)
  })
  it('reaches a control that is not lined up when it is the only one below', () => {
    expect(nearest(at(5, 0), [at(0, 2)], 'ArrowDown')).toBe(0)
  })
})
