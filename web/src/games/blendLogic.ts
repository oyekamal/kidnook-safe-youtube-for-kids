/** Sound blending: which clip each tile plays, the picture words, and how clips are joined into one sound. */
import { shuffle, type Rng } from './logic'

/** Letters on the tile -> clip in public/games/sounds. No "r": the one we have is not a free human recording. */
export const TILES: Record<string, string> = {
  a: 'short-a', e: 'short-e', i: 'short-i', o: 'short-o', u: 'short-u',
  ee: 'long-e', oo: 'long-oo', oa: 'long-o', ow: 'ow-ou', ai: 'long-a', igh: 'long-i',
  s: 'cons-s', t: 'stop-t', p: 'stop-p', n: 'cons-n', m: 'cons-m', d: 'stop-d', g: 'stop-g', c: 'stop-ck', h: 'cons-h', b: 'stop-b',
  f: 'cons-f', l: 'cons-l', j: 'stop-j', v: 'cons-v', w: 'cons-w', x: 'extra-x', y: 'cons-y', z: 'cons-z',
  sh: 'digraph-sh', ch: 'digraph-ch', th: 'digraph-th-quiet', ng: 'digraph-ng',
  k: 'stop-ck', ck: 'stop-ck', ll: 'cons-l', ey: 'long-e', oe: 'long-oo',
}
export const VOWELS = ['a', 'e', 'i', 'o', 'u', 'ee', 'oo', 'oa', 'ow', 'ai', 'igh']
export const CONSONANTS = ['s', 't', 'p', 'n', 'm', 'd', 'g', 'c', 'h', 'b', 'f', 'l', 'j', 'v', 'w', 'x', 'y', 'z', 'sh', 'ch', 'th', 'ng']

const split = (s: string) => Object.fromEntries(s.split(', ').map((w) => [w.replace(/ /g, ''), w.split(' ')]))
/**
 * Goal words that have a picture. The word itself is never recorded: it is always made from the sounds.
 * Only words that a speech recogniser heard correctly, or nearly, when made this way (docs/GAMES.md).
 */
export const EASY: Record<string, string[]> = split('c a t, s u n, d o g, p i g, b u s, h a t, b e d, b o x, b u g, n e t, p e n, h e n, w e b, b a t, f o x')
export const HARD: Record<string, string[]> = split('f i sh, m oo n, s o ck, d u ck, b oa t, g oa t, t oo th, ch i ck, l o ck, c ow, sh oe')
/** Words with a picture that can be found by mixing, but are never asked for: they come out less clear. */
const MORE: Record<string, string[]> = split('m a p, c u p, sh ee p, v a n, c oa t, b e ll, k ey')
export const WORDS = { ...EASY, ...HARD, ...MORE }

const heard = (tiles: string[]) => tiles.map((t) => TILES[t]).join(' ')
/** Same sounds in the same order, however they are spelled. */
export const sameSounds = (a: string[], b: string[]) => heard(a) === heard(b)
/** The picture word these tiles make, if there is one. */
export const wordFor = (tiles: string[]) => Object.keys(WORDS).find((w) => sameSounds(WORDS[w], tiles))

/** Joined, these sound like rude words, so in this app they are only ever played one sound at a time. */
const RUDE = ['sh i t', 'sh i p', 'sh i d', 'f u c', 'f a g', 'c o c', 'd i c', 't i t', 'p i s', 'p i sh', 'c u m', 'c u n t', 'b i ch', 'ee b i ch', 's l u t', 't w a t', 'w a ng c', 'w a n c', 'n i g', 's e x', 'a s', 'a n u s', 'h oa', 'p oo f', 'c oo n', 's p i c', 'p a c ee', 'd ai g oa', 't u d', 'n o b', 'c n o b', 'b u g u'].map((w) => heard(w.split(' ')))
export const canJoin = (tiles: string[]) => {
  const h = ` ${heard(tiles)} `
  return !RUDE.some((x) => h.includes(` ${x} `))
}

export interface BlendQ { word: string; tiles: string[]; tray: string[] }
export function blendRound(level: number, r: Rng, count = 5): BlendQ[] {
  const pool = level <= 2 ? EASY : level === 3 ? { ...EASY, ...HARD } : HARD
  return shuffle(r, Object.keys(pool)).slice(0, count).map((word) => {
    const tiles = pool[word]
    const taken = new Set(tiles.map((t) => TILES[t]))
    const extra = (from: string[], n: number) => shuffle(r, from.filter((t) => !taken.has(TILES[t]))).slice(0, n)
    const [v, c] = [[0, 1], [1, 1], [1, 2], [1, 2], [2, 3]][level - 1]
    return { word, tiles, tray: shuffle(r, [...tiles, ...extra(VOWELS.slice(0, level < 3 ? 5 : 11), v), ...extra(CONSONANTS.slice(0, level < 3 ? 12 : 22), c)]) }
  })
}

/* ---------- joining ---------- */
const isVowel = (id: string) => /^(short|long|ow|oi|aw)/.test(id)
const isStop = (id: string) => /^(stop|digraph-ch|extra-x)/.test(id)
const isHiss = (id: string) => /^(cons-[fsh]$|digraph-(sh|th-quiet))/.test(id)
const rms = (x: Float32Array) => Math.sqrt(x.reduce((s, v) => s + v * v, 0) / (x.length || 1))
const peak = (x: Float32Array) => x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1

/**
 * Slides sounds together the way a reader does: each one is shortened and levelled, held sounds
 * overlap their neighbour, and a stop (p, t, k ...) gets the short silence the mouth makes before it.
 */
export function joinSounds(ids: string[], clips: Float32Array[], rate: number): Float32Array {
  const n = (sec: number) => Math.round(sec * rate)
  const mixed = new Float32Array(clips.reduce((s, c) => s + c.length + n(0.1), n(0.1)))
  let end = 0
  ids.forEach((id, i) => {
    const first = i === 0
    const last = i === ids.length - 1
    const top = peak(clips[i])
    let from = clips[i].findIndex((v) => Math.abs(v) > top * 0.03)
    let to = clips[i].length
    while (Math.abs(clips[i][to - 1]) <= top * 0.03) to--
    let a = clips[i].slice(from, to)
    let sec = 1
    let gain: number
    if (isVowel(id)) {
      gain = 0.12 / rms(a)
      sec = 0.22 * (last || ids.length === 2 ? 1.35 : 1) * (id.startsWith('short') ? 1 : 1.3)
    } else if (isStop(id)) gain = 0.45 / peak(a)
    else if (isHiss(id)) { gain = 0.06 / rms(a); sec = 0.16 }
    else { gain = 0.1 / rms(a); sec = first ? 0.11 : 0.15 }
    if (a.length > n(sec)) {
      from = isVowel(id) && first ? 0 : Math.floor((a.length - n(sec)) / 2)
      a = a.slice(from, from + n(sec))
    }
    const half = Math.floor(a.length / 2)
    const fadeIn = Math.min(n(isStop(id) ? 0.004 : 0.04), half)
    const fadeOut = Math.min(n(last ? 0.05 : isStop(id) ? 0.004 : 0.04), half)
    const afterStop = !first && isStop(ids[i - 1])
    const at = first ? 0 : isStop(id) ? end + n(0.06) : Math.max(0, end - (afterStop ? n(0.03) : fadeIn))
    for (let k = 0; k < a.length; k++) {
      const up = k < fadeIn ? Math.sin((k / fadeIn) * (Math.PI / 2)) : 1
      const down = a.length - 1 - k < fadeOut ? Math.sin(((a.length - 1 - k) / fadeOut) * (Math.PI / 2)) : 1
      mixed[at + k] += a[k] * gain * up * down
    }
    end = at + a.length
  })
  const out = mixed.slice(0, end)
  const loud = 0.8 / peak(out)
  return out.map((v) => v * loud)
}
