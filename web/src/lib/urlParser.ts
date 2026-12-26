/**
 * Turns whatever a parent pastes into a typed reference to a YouTube thing.
 * Pure and offline: it never fetches anything and never throws.
 */

export type ParsedLink =
  | { type: 'video'; id: string; isShortLink: boolean; playlistId?: string }
  | { type: 'playlist'; id: string }
  | { type: 'channel'; by: 'handle' | 'id' | 'custom' | 'user'; value: string; shortsTab: boolean }
  | { type: 'invalid'; reason: string }

const ID_RE = /^[A-Za-z0-9_-]{11}$/
const HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be', 'youtube-nocookie.com', 'www.youtube-nocookie.com']

function safeUrl(input: string): URL | null {
  const trimmed = input.trim()
  if (!trimmed) return null
  const withScheme = /^[a-z]+:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    return new URL(withScheme)
  } catch {
    return null
  }
}

/** Every different YouTube link in some text: a shared message, or several links pasted together. */
export function findLinks(text: string): ParsedLink[] {
  const seen = new Set<string>()
  return text
    .split(/[\s,<>"]+/)
    .filter((w) => /[./]/.test(w) || text.trim() === w) // a bare 11-letter word inside a sentence is not a video id
    .map(parseYouTubeLink)
    .filter((l) => {
      if (l.type === 'invalid') return false
      const key = l.type === 'channel' ? `c:${l.value}` : l.id
      return !seen.has(key) && !!seen.add(key)
    })
}

export function parseYouTubeLink(input: string): ParsedLink {
  const text = (input ?? '').trim()
  if (ID_RE.test(text)) return { type: 'video', id: text, isShortLink: false }

  const url = safeUrl(text)
  if (!url || !HOSTS.includes(url.hostname.toLowerCase())) {
    return { type: 'invalid', reason: 'This does not look like a YouTube link.' }
  }
  const host = url.hostname.toLowerCase()
  const parts = url.pathname.split('/').filter(Boolean)
  const list = url.searchParams.get('list') ?? undefined

  if (host === 'youtu.be') {
    return ID_RE.test(parts[0] ?? '')
      ? { type: 'video', id: parts[0], isShortLink: false, playlistId: validList(list) }
      : { type: 'invalid', reason: 'That short link has no video id.' }
  }

  const first = parts[0] ?? ''
  if (first === 'watch') {
    const v = url.searchParams.get('v') ?? ''
    if (ID_RE.test(v)) return { type: 'video', id: v, isShortLink: false, playlistId: validList(list) }
    if (validList(list)) return { type: 'playlist', id: list as string }
    return { type: 'invalid', reason: 'That link has no video id.' }
  }
  if (first === 'shorts' || first === 'embed' || first === 'live' || first === 'v') {
    return ID_RE.test(parts[1] ?? '')
      ? { type: 'video', id: parts[1], isShortLink: first === 'shorts' }
      : { type: 'invalid', reason: 'That link has no video id.' }
  }
  if (first === 'playlist') {
    if (list && /^(PL|OL|UU|FL)/.test(list)) return { type: 'playlist', id: list }
    return { type: 'invalid', reason: 'Personal or automatic playlists cannot be added.' }
  }
  if (first.startsWith('@')) {
    return { type: 'channel', by: 'handle', value: first.slice(1), shortsTab: parts[1] === 'shorts' }
  }
  if (first === 'channel' && /^UC[A-Za-z0-9_-]{20,}$/.test(parts[1] ?? '')) {
    return { type: 'channel', by: 'id', value: parts[1], shortsTab: parts[2] === 'shorts' }
  }
  if (first === 'c' && parts[1]) return { type: 'channel', by: 'custom', value: parts[1], shortsTab: parts[2] === 'shorts' }
  if (first === 'user' && parts[1]) return { type: 'channel', by: 'user', value: parts[1], shortsTab: parts[2] === 'shorts' }
  return { type: 'invalid', reason: 'This YouTube link is not a video, playlist or channel.' }
}

/** Playlists the parent can approve: not mixes (RD), liked (LL) or watch later (WL). */
function validList(list: string | undefined): string | undefined {
  return list && /^(PL|OL|UU|FL)/.test(list) ? list : undefined
}
