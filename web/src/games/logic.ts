/** What each game asks, by level 1 to 5. Pure functions with the random source passed in, so they can be tested. */
export type Rng = () => number
export type GameId = 'path' | 'feed' | 'pattern' | 'sort' | 'start' | 'blend' | 'breathe'
export const MAX_LEVEL = 5

const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1))
export const pick = <T,>(r: Rng, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)]
export function shuffle<T>(r: Rng, xs: readonly T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = int(r, 0, i)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const startLevel = (age: 'little' | 'big') => (age === 'little' ? 1 : 3)
/** Harder after a round that went well, easier after a hard one. The child is never told. */
export function nextLevel(level: number, right: number, total: number): number {
  const step = right / total >= 0.8 ? 1 : right / total < 0.5 ? -1 : 0
  return Math.min(MAX_LEVEL, Math.max(1, level + step))
}

/* ---------- Number path: ten squares in a line, count on from where you are ---------- */
export function pathBoard(level: number, r: Rng): { from: number; maxSpin: number } {
  if (level <= 2) return { from: 1, maxSpin: level + 1 }
  if (level === 3) return { from: 11, maxSpin: 3 }
  if (level === 4) return { from: 10 * int(r, 2, 4) + 1, maxSpin: 4 }
  return { from: 10 * int(r, 2, 8) + 5, maxSpin: 5 } // crosses a ten: ... 29, 30, 31 ...
}
export const spin = (left: number, max: number, r: Rng) => int(r, 1, Math.min(left, max))

/* ---------- Feed Nook: give exactly this many, later make ten ---------- */
export type FeedQ = { kind: 'give'; n: number } | { kind: 'ten'; have: number; options: number[] }
export function feedQ(level: number, r: Rng, last?: number): FeedQ {
  const range = [[1, 3], [2, 5], [4, 10], [5, 9], [1, 9]][level - 1]
  let n = int(r, range[0], range[1])
  if (n === last) n = n === range[1] ? range[0] : n + 1
  if (level <= 3) return { kind: 'give', n }
  const answer = 10 - n
  const near = [answer - 1, answer + 1, answer + 2, answer - 2].filter((x) => x >= 1 && x <= 9)
  return { kind: 'ten', have: n, options: [answer, ...near.slice(0, 2)].sort((a, b) => a - b) }
}

/* ---------- What comes next? ---------- */
const UNITS = [['AB'], ['AAB', 'ABB'], ['ABC'], ['AABB', 'ABBC', 'AABC'], ['ABAC', 'ABCB', 'AABBC']]
export const PATTERN_THINGS = ['sun', 'moon', 'fish', 'leaf', 'ball', 'duck'] as const
export interface PatternQ { row: string[]; gap: number; options: string[] }
export function patternQ(level: number, r: Rng): PatternQ {
  const unit = pick(r, UNITS[level - 1])
  const things = shuffle(r, PATTERN_THINGS)
  const at = (i: number) => things[unit.charCodeAt(i % unit.length) - 65]
  // Two whole turns always show first, so there is a pattern to see before the gap.
  const gap = unit.length * 2 + int(r, 0, unit.length - 1)
  const row = Array.from({ length: gap + 1 }, (_, i) => at(i))
  const others = [...new Set(row)].filter((x) => x !== row[gap])
  return { row, gap, options: shuffle(r, [row[gap], ...others.slice(0, 2)]) }
}

/* ---------- Sort it: the rule can change ---------- */
export type Rule = 'colour' | 'shape'
export type Colour = 'blue' | 'yellow'
export type Shape = 'star' | 'heart'
export interface Thing { colour: Colour; shape: Shape }
export const BASKETS: readonly Thing[] = [{ colour: 'blue', shape: 'star' }, { colour: 'yellow', shape: 'heart' }]
export const SORT_ITEMS = 8
export function sortRound(level: number, r: Rng): { rule: Rule; thing: Thing }[] {
  const first: Rule = level === 1 ? 'colour' : level === 2 ? 'shape' : pick(r, ['colour', 'shape'] as const)
  const other: Rule = first === 'colour' ? 'shape' : 'colour'
  let rule = first
  return Array.from({ length: SORT_ITEMS }, (_, i) => {
    if (level === 3) rule = i < 4 ? first : other
    if (level === 4) rule = Math.floor(i / 3) % 2 ? other : first
    if (level === 5) rule = i < 2 ? first : pick(r, ['colour', 'shape'] as const)
    // Mostly things that belong in different baskets under the two rules: only the rule can answer them.
    const colour = pick(r, ['blue', 'yellow'] as const)
    const clash = r() < 0.75
    const shape: Shape = (colour === 'blue') === clash ? 'heart' : 'star'
    return { rule, thing: { colour, shape } }
  })
}
export const basketFor = (rule: Rule, t: Thing) => BASKETS.findIndex((b) => (rule === 'colour' ? b.colour === t.colour : b.shape === t.shape))

/* ---------- Same start: which word begins with the same sound? ---------- */
/** Grouped by first sound. Only words whose first letter makes that sound, and no blends (no "star", "tree"). */
export const SOUNDS: Record<string, string[]> = {
  s: ['sun', 'seal', 'sandwich'], m: ['moon', 'mouse', 'mango'], b: ['ball', 'bus', 'bear', 'banana'], f: ['fish', 'fox', 'feather'],
  d: ['dog', 'duck', 'door'], c: ['cat', 'car', 'cow', 'carrot'], t: ['tiger', 'tomato', 'turtle'], p: ['pear', 'panda', 'pizza', 'penguin', 'pencil'],
  h: ['hat', 'horse', 'house'], l: ['lion', 'lemon', 'leaf'], r: ['rabbit', 'robot', 'ring', 'rocket'], g: ['goat', 'guitar'], sh: ['sheep', 'ship'],
}
/** Sounds that are easy to mix up: kept apart on the easy levels, put together on the hard ones. */
export const CLOSE: Record<string, string> = { s: 'sh', sh: 's', b: 'p', p: 'b', d: 't', t: 'd', c: 'g', g: 'c' }
export interface StartQ { sound: string; target: string; answer: string; options: string[] }
export function startQ(level: number, r: Rng, used: string[] = []): StartQ {
  const free = Object.keys(SOUNDS).filter((s) => !used.includes(s) && (level < 4 || used.length > 3 || s in CLOSE))
  const sound = pick(r, free.length ? free : Object.keys(SOUNDS))
  const [target, answer] = shuffle(r, SOUNDS[sound])
  const wrong = shuffle(r, Object.keys(SOUNDS).filter((s) => s !== sound && s !== CLOSE[sound]))
  if (level >= 4 && CLOSE[sound]) wrong.unshift(CLOSE[sound])
  const count = [1, 1, 2, 2, 3][level - 1]
  return { sound, target, answer, options: shuffle(r, [answer, ...wrong.slice(0, count).map((s) => pick(r, SOUNDS[s]))]) }
}
