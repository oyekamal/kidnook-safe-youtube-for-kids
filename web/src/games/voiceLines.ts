import { SOUNDS } from './logic'

const words = Object.values(SOUNDS).flat()
/** Every spoken line. `tools/make_voice.py` turns this list into public/games/voice/<key>.mp3. */
export const VOICE_LINES: Record<string, string> = {
  ...Object.fromEntries(Array.from({ length: 99 }, (_, i) => [`n${i + 1}`, String(i + 1)])),
  ...Object.fromEntries(words.map((w) => [`w_${w}`, w])),
  ...Object.fromEntries(words.map((w) => [`like_${w}`, `Which one starts like ${w}?`])),
  ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`give_${i + 1}`, `Can you give Nook ${i + 1}?`])),
  path_spin: 'Tap to see how many steps.',
  path_next: 'What number comes next?',
  path_done: 'You made it to the end!',
  ten_ask: 'How many more to make ten?',
  pattern_ask: 'What comes next?',
  sort_colour: 'Sort by colour.',
  sort_shape: 'Sort by shape.',
  sort_change: 'New rule!',
  is_blue: 'This one is blue.',
  is_yellow: 'This one is yellow.',
  is_star: 'This one is a star.',
  is_heart: 'This one is a heart.',
  blend_ask: 'Listen. Then choose the sounds.',
  blend_says: 'Your sounds say',
  blend_free: 'Choose some sounds. Then tap Blend.',
  blend_found: 'You made a word!',
  breathe_start: 'Let’s take four slow breaths.',
  breathe_in: 'Smell the flower.',
  breathe_out: 'Blow out the candle.',
  breathe_end: 'How does your body feel now?',
  yes1: 'Yes!',
  yes2: 'That’s it.',
  yes3: 'You worked it out.',
  done: 'All done!',
}
