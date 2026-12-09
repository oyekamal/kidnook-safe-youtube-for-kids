import { useCallback, useEffect, useRef } from 'react'
import { PlayCounter } from './timeLimit'
import { useStore } from './store'

/**
 * Counts real playing seconds for one child. Hand the returned function to the player's
 * onState: it tells the counter when playback starts and stops.
 */
export function usePlaytime(profileId: string): (playing: boolean) => void {
  const { addPlayedSeconds } = useStore()
  const add = useRef(addPlayedSeconds)
  add.current = addPlayedSeconds
  const counter = useRef(new PlayCounter())

  useEffect(() => {
    const c = counter.current
    const t = window.setInterval(() => {
      const n = c.tick(Date.now())
      if (n) add.current(profileId, n)
    }, 1000)
    return () => {
      window.clearInterval(t)
      const n = c.setPlaying(false, Date.now())
      if (n) add.current(profileId, n)
    }
  }, [profileId])

  return useCallback(
    (playing: boolean) => {
      const n = counter.current.setPlaying(playing, Date.now())
      if (n) add.current(profileId, n)
    },
    [profileId],
  )
}
