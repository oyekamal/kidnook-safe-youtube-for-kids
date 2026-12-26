import { useEffect, useState } from 'react'
import { isTv } from './native'

export interface Route {
  path: string[]
  query: URLSearchParams
}

function read(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [p, q = ''] = raw.split('?')
  return { path: p.split('/').filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(q) }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => setRoute(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

/** On a TV a video opens full screen; Back returns to the shelf. */
export const watchPath = (pid: string, videoId: string) => `/c/${pid}/watch/${videoId}${isTv() ? '?full=1' : ''}`

export function go(path: string, replace = false) {
  const target = `#${path.startsWith('/') ? path : `/${path}`}`
  if (replace) window.location.replace(target)
  else window.location.hash = target
}
