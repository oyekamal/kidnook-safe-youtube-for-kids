// The Android app (kidnook-android) injects KidnookNative into our own page only. In a browser it is absent and this does nothing.
declare global {
  interface Window { KidnookNative?: { postMessage(message: string): void } }
}

/** Child watching: the app pins the screen. Grown-ups area: the app unpins it. */
export function setKidMode(on: boolean): void {
  window.KidnookNative?.postMessage(on ? 'kid-on' : 'kid-off')
}
