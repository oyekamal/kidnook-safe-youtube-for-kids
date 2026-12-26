import { useEffect, useRef } from 'react'
import { mediaUrl } from '../lib/youtube'
import type { PlayerProps } from '../ui/YouTubePlayer'

/** Plays a file the parent picked, from the app's own storage. No internet. */
export function LocalPlayer({ videoId, onState, onEnded, onError, onDuration, handleRef }: PlayerProps) {
  const el = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = el.current
    if (handleRef && v) {
      handleRef.current = {
        mute: () => { v.muted = true }, unMute: () => { v.muted = false }, isMuted: () => v.muted,
        play: () => void v.play(), pause: () => v.pause(), seekBy: (s) => { v.currentTime = Math.max(0, v.currentTime + s) },
      }
    }
    return () => { if (handleRef) handleRef.current = null }
  }, [handleRef])
  return (
    <video
      ref={el}
      className="player"
      src={mediaUrl(videoId)}
      poster={`${mediaUrl(videoId)}.jpg`}
      controls
      autoPlay
      playsInline
      controlsList="nodownload"
      onPlaying={() => onState?.(1, true)}
      onPause={() => onState?.(2, false)}
      onWaiting={() => onState?.(3, false)}
      onEnded={() => { onState?.(0, false); onEnded?.() }}
      onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && onDuration?.(e.currentTarget.duration)}
      onError={() => onError?.(5)}
    />
  )
}
