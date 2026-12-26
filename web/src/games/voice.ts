/** Spoken lines for the games: small clips, because Android's web view has no speech of its own. */
const MUTE = 'kidnook-games-mute'
let el: HTMLAudioElement | undefined
let turn = 0
let stop: (() => void) | undefined

export const isMuted = () => localStorage.getItem(MUTE) === '1'
export function setMuted(on: boolean) {
  localStorage.setItem(MUTE, on ? '1' : '0')
  if (on) hush()
}
export const pause = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms))

/** Stops whatever is being said. */
export function hush() {
  turn++
  el?.pause()
  stop?.()
}

/** Says the lines one after another. Resolves false when something newer was said instead. */
export async function say(keys: string[], onKey?: (i: number) => void): Promise<boolean> {
  hush()
  const mine = turn
  for (const [i, key] of keys.entries()) {
    onKey?.(i)
    if (isMuted()) await pause(450)
    else await clip(`./games/voice/${key}.mp3`)
    if (mine !== turn) return false
  }
  return true
}

function clip(src: string): Promise<void> {
  el ??= new Audio()
  const a = el
  return new Promise((done) => {
    const end = () => {
      window.clearTimeout(t)
      a.onended = a.onerror = null
      stop = undefined
      done()
    }
    const t = window.setTimeout(end, 8000) // a clip that never starts must not freeze the game
    stop = end
    a.onended = a.onerror = end
    a.src = src
    a.play().catch(end)
  })
}
