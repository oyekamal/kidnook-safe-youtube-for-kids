/** Plays the phonics sounds: one alone, or several joined into one (see joinSounds). */
import { joinSounds, TILES } from './blendLogic'
import { hush } from './voice'

let ctx: AudioContext | undefined
let playing: AudioBufferSourceNode | undefined
const clips = new Map<string, Promise<Float32Array>>()

const audio = () => (ctx ??= new AudioContext())
function load(id: string): Promise<Float32Array> {
  let p = clips.get(id)
  if (!p) {
    p = fetch(`./games/sounds/${id}.wav`).then((r) => r.arrayBuffer()).then((b) => audio().decodeAudioData(b)).then((b) => b.getChannelData(0))
    p.catch(() => clips.delete(id))
    clips.set(id, p)
  }
  return p
}

export function stopSounds() {
  playing?.stop()
  playing = undefined
}

/** Resolves when the sound ends (or was replaced by a newer one). The voice button does not mute these: they are the game. */
export async function playTiles(tiles: string[], onStart?: () => void): Promise<void> {
  hush()
  stopSounds()
  const ids = tiles.map((t) => TILES[t])
  try {
    const c = audio()
    void c.resume()
    const data = await Promise.all(ids.map(load))
    const samples = joinSounds(ids, data, c.sampleRate)
    const buffer = c.createBuffer(1, samples.length, c.sampleRate)
    buffer.getChannelData(0).set(samples)
    stopSounds()
    const src = (playing = c.createBufferSource())
    src.buffer = buffer
    src.connect(c.destination)
    onStart?.()
    await new Promise<void>((done) => {
      const t = window.setTimeout(done, buffer.duration * 1000 + 600) // if the sound system is asleep, do not freeze the game
      src.onended = () => { window.clearTimeout(t); done() }
      src.start()
    })
  } catch { /* a sound that cannot load stays silent; the game goes on */ }
}
