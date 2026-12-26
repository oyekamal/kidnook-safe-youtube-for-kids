import { useSyncExternalStore } from 'react'

// The Android app (kidnook-android) injects KidnookNative into our own page only. In a browser it is absent and this does nothing.
interface Bridge { postMessage(message: string): void; onmessage?: ((e: { data: string }) => void) | null }
declare global {
  interface Window { KidnookNative?: Bridge }
}

/** A video file the parent picked. The app copied it into its own storage; it plays from /media/ with no internet. */
export interface LocalMedia { id: string; title: string; durationSec?: number }

interface NativeState {
  tv: boolean
  /** The phone's own dark mode. Undefined in a browser, where the media query answers. */
  dark?: boolean
  pinned: boolean
  /** Text shared to Kidnook from another app (the YouTube app's Share button). */
  shared?: string
  clipboard?: string
  media?: LocalMedia
  mediaError?: string
  /** A picked file is being copied. */
  mediaBusy?: boolean
}

const PIN_KEY = 'kidnook.screenPinning'
let state: NativeState = { tv: typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('tv'), pinned: false }
const listeners = new Set<() => void>()
const post = (m: string) => window.KidnookNative?.postMessage(m)

export function patchNative(patch: Partial<NativeState>): void {
  state = { ...state, ...patch }
  document.documentElement.toggleAttribute('data-tv', state.tv)
  listeners.forEach((l) => l())
}

/** Starts the conversation with the app. The app answers with its state and again whenever that changes. */
export function connectNative(): void {
  patchNative({})
  if (!window.KidnookNative) return
  window.KidnookNative.onmessage = (e) => {
    try {
      patchNative(JSON.parse(e.data) as Partial<NativeState>)
    } catch {
      /* not for us */
    }
  }
  post('hello')
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}
export const useNative = (): NativeState => useSyncExternalStore(subscribe, () => state)
export const isTv = () => state.tv

/** True inside the Android app. */
export const inApp = () => !!window.KidnookNative

/** Grown-ups can turn pinning off (Settings). On by default. */
export const pinningOn = () => localStorage.getItem(PIN_KEY) !== 'off'
export function setPinning(on: boolean): void {
  localStorage.setItem(PIN_KEY, on ? 'on' : 'off')
}

/** A child is watching: the app pins the screen. */
export function startKidMode(): void {
  if (pinningOn()) post('kid-on')
}

/**
 * Only ever on the grown-up's tap: when a phone has a screen lock, Android itself locks it on unpinning,
 * which looks like Kidnook switching the screen off if it happens by surprise.
 */
export const unpinScreen = () => post('kid-off')

export const tellTheme = (dark: boolean) => post(dark ? 'theme-dark' : 'theme-light')
export const showKeyboard = () => post('keyboard')
export const pickMedia = () => post('media-pick')
export const deleteMedia = (id: string) => post(`media-delete:${id}`)
export const clearMedia = () => post('media-clear')

/** Android WebView has no clipboard access of its own, so the app reads it when the parent taps Paste. */
export async function readClipboard(): Promise<void> {
  if (inApp()) return post('clipboard')
  try {
    patchNative({ clipboard: await navigator.clipboard.readText() })
  } catch {
    /* the browser said no: the parent can still paste by hand */
  }
}
