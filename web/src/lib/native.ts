// The Android app (kidnook-android) injects KidnookNative into our own page only. In a browser it is absent and this does nothing.
declare global {
  interface Window { KidnookNative?: { postMessage(message: string): void } }
}

const PIN_KEY = 'kidnook.screenPinning'

/** True inside the Android app, where the screen can be pinned. */
export const inApp = () => !!window.KidnookNative

/** Grown-ups can turn pinning off (Settings). On by default. */
export const pinningOn = () => localStorage.getItem(PIN_KEY) !== 'off'
export function setPinning(on: boolean): void {
  localStorage.setItem(PIN_KEY, on ? 'on' : 'off')
  if (!on) window.KidnookNative?.postMessage('kid-off')
}

/** Child watching: the app pins the screen. Grown-ups area: the app unpins it. */
export function setKidMode(on: boolean): void {
  window.KidnookNative?.postMessage(on && pinningOn() ? 'kid-on' : 'kid-off')
}
