import { HeartIcon } from '../ui/Icons'
import { useStore } from '../lib/store'
import type { Profile } from '../lib/types'

/** A local "favourite". It lives in this child's profile and is never sent to YouTube. */
export function FavButton({ profile, videoId, variant = 'pill' }: { profile: Profile; videoId: string; variant?: 'pill' | 'round' }) {
  const { toggleFavourite } = useStore()
  const on = !!profile.favourites?.includes(videoId)
  const label = on ? 'Remove from favourites' : 'Favourite'
  if (variant === 'round') {
    return (
      <button type="button" className={on ? 'rail-btn on' : 'rail-btn'} aria-pressed={on} aria-label={label} onClick={() => toggleFavourite(profile.id, videoId)}>
        <span className="round-btn"><HeartIcon size={26} filled={on} /></span>
        <span className="rail-label">{on ? 'Saved' : 'Favourite'}</span>
      </button>
    )
  }
  return (
    <button type="button" className={on ? 'btn btn-secondary fav on' : 'btn btn-secondary fav'} aria-pressed={on} onClick={() => toggleFavourite(profile.id, videoId)}>
      <HeartIcon size={20} filled={on} /> {on ? 'Saved' : 'Favourite'}
    </button>
  )
}
