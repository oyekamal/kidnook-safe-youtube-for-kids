/** Remote control (D-pad) navigation for TVs: an arrow key moves focus to the nearest control in that direction. */
import { showKeyboard } from './native'

export interface Box { left: number; top: number; right: number; bottom: number }
export type Dir = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown'

/** Index of the best box to move to, or -1. Lower score = nearer; being off to the side costs more than being far ahead. */
export function nearest(from: Box, boxes: Box[], dir: Dir): number {
  const horizontal = dir === 'ArrowLeft' || dir === 'ArrowRight'
  let best = -1
  let bestScore = Infinity
  boxes.forEach((b, i) => {
    const ahead = dir === 'ArrowRight' ? b.left - from.right : dir === 'ArrowLeft' ? from.left - b.right : dir === 'ArrowDown' ? b.top - from.bottom : from.top - b.bottom
    if (ahead < -4) return
    // Distance between the two on the other axis; 0 when they overlap.
    const gap = horizontal ? Math.max(0, b.top - from.bottom, from.top - b.bottom) : Math.max(0, b.left - from.right, from.left - b.right)
    if (horizontal && gap > 0) return // left and right stay in the row
    const centre = horizontal ? Math.abs(b.top + b.bottom - from.top - from.bottom) / 2 : Math.abs(b.left + b.right - from.left - from.right) / 2
    const score = Math.max(0, ahead) + gap * 3 + centre * 0.2
    if (score < bestScore) { bestScore = score; best = i }
  })
  return best
}

const SELECTOR = 'a[href]:not([tabindex="-1"]), button:not(:disabled), input:not(:disabled), summary'

function scope(): ParentNode {
  return document.querySelector('[role="dialog"]') ?? document.querySelector('.stage.full') ?? document
}
function controls(root: ParentNode): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(SELECTOR)].filter((e) => e.getClientRects().length > 0)
}
function focusOn(el: HTMLElement | undefined) {
  // Passing over a text box must not open the TV keyboard; pressing OK on it does.
  if (el instanceof HTMLInputElement) el.inputMode = 'none'
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' })
}
/** The page's own first control, not the search box or the back link above it. */
function focusFirst() {
  const root = scope()
  const main = root === document ? document.querySelector('main') : null
  focusOn(controls(main ?? root)[0] ?? controls(root)[0])
}

/** A pressed button that is now disabled ("Add child") hands over to the next control, not to the top of the page. */
function focusAfter(el: HTMLElement | null) {
  const next = el?.isConnected ? controls(scope()).find((c) => el.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING) : undefined
  if (next) focusOn(next)
  else focusFirst()
}

/** True while the video fills the TV: the watch page handles every key then. */
const videoHasKeys = () => !!document.querySelector('.stage.full:not(.has-panel)')

export function startSpatialNavigation(): () => void {
  let wantsKeyboard = false
  // Opened when OK is let go, so the same press cannot also land on the keyboard.
  const onKeyUp = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && wantsKeyboard) {
      wantsKeyboard = false
      const input = document.activeElement
      if (!(input instanceof HTMLInputElement)) return
      input.inputMode = ''
      window.setTimeout(showKeyboard, 200) // Android first has to hear that the box takes text again
    }
  }
  const onKey = (e: KeyboardEvent) => {
    if (videoHasKeys() || e.defaultPrevented) return
    const active = document.activeElement as HTMLElement | null
    const lost = !active || active === document.body || !scope().contains(active)
    const input = active instanceof HTMLInputElement && active.type !== 'checkbox' ? active : null
    if (e.key === 'Enter') {
      if (lost) { e.preventDefault(); focusFirst() }
      else if (input && !e.repeat && !input.value) { e.preventDefault(); wantsKeyboard = true }
      return
    }
    if (!e.key.startsWith('Arrow')) return
    if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && document.querySelector('.reel')) return // the reel moves one Short
    if (input && input.value && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return // moves the caret
    e.preventDefault()
    if (lost) return focusFirst()
    const list = controls(scope()).filter((x) => x !== active)
    const i = nearest(active.getBoundingClientRect(), list.map((x) => x.getBoundingClientRect()), e.key as Dir)
    if (i >= 0) focusOn(list[i])
  }
  // A new screen, or a pressed button that went away, must never leave the remote with nothing selected.
  let queued = 0
  let last: HTMLElement | null = null
  const remember = (e: FocusEvent) => { last = e.target as HTMLElement }
  const keepFocus = () => {
    cancelAnimationFrame(queued)
    queued = requestAnimationFrame(() => {
      const a = document.activeElement
      if (!videoHasKeys() && (!a || a === document.body || !scope().contains(a))) focusAfter(last)
    })
  }
  const watch = new MutationObserver(keepFocus)
  keepFocus()
  window.addEventListener('keydown', onKey)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('focusin', remember)
  watch.observe(document.body, { childList: true, subtree: true })
  return () => {
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('keyup', onKeyUp)
    window.removeEventListener('focusin', remember)
    watch.disconnect()
    cancelAnimationFrame(queued)
  }
}
