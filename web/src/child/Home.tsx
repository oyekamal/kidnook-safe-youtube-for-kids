import { Fragment, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, ClipIcon, GameIcon } from '../ui/Icons'
import { ShortCard, VideoCard } from './Cards'
import type { Profile, Video } from '../lib/types'
import type { ChannelEntry } from './useLibrary'
import { useRef } from 'react'
import { useOnline } from '../lib/useOnline'
import { CATALOG_CATEGORIES } from '../lib/catalog'

const SHELF_AFTER = 4

const PlayGame = ({ pid, className = 'btn btn-secondary' }: { pid: string; className?: string }) => (
  <a className={className} href={`#/c/${pid}/games`}>
    <GameIcon size={20} /> Play a game
  </a>
)

export function EmptyShelf({ pid, title, text, games }: { pid: string; title: string; text: string; games?: boolean }) {
  return (
    <div className="empty">
      <img src="./mascot/waving.png" alt="" width={160} height={160} />
      <h1>{title}</h1>
      <p>{text}</p>
      <a className="btn btn-primary" href={`#/gate/parent/${pid}`}>
        Ask a grown-up
      </a>
      {games && <PlayGame pid={pid} />}
    </div>
  )
}

export function ShortsShelf({ shorts, pid }: { shorts: Video[]; pid: string }) {
  const row = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <section className="shelf" aria-labelledby="shorts-h">
      <div className="shelf-head">
        <h2 id="shorts-h">
          <ClipIcon size={24} /> Shorts
        </h2>
        <div className="shelf-arrows">
          <button className="icon-btn" onClick={() => scroll(-1)} aria-label="Scroll Shorts back">
            <ChevronLeftIcon />
          </button>
          <button className="icon-btn" onClick={() => scroll(1)} aria-label="Scroll Shorts forward">
            <ChevronRightIcon />
          </button>
        </div>
      </div>
      <div className="shelf-row" ref={row}>
        {shorts.map((v) => (
          <ShortCard key={v.id} video={v} pid={pid} />
        ))}
      </div>
    </section>
  )
}

export function Home({ profile, long, shorts, channels, catsOf, query }: { profile: Profile; long: Video[]; shorts: Video[]; channels: ChannelEntry[]; catsOf: (id: string) => string[]; query: string }) {
  const [chip, setChip] = useState<string>('all')
  const q = query.trim().toLowerCase()
  const match = (v: Video) => !q || v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q)
  const favs = profile.favourites ?? []
  const myCats = CATALOG_CATEGORIES.filter((c) => [...long, ...shorts].some((v) => catsOf(v.id).includes(c.id)))
  const inChip = (v: Video) => (chip === 'all' ? true : chip === 'fav' ? favs.includes(v.id) : chip.startsWith('cat:') ? catsOf(v.id).includes(chip.slice(4)) : v.channelKey === chip)
  const games = profile.games !== false
  // With no internet only the parent's own files can play, so only they are shown.
  const online = useOnline()
  const videos = long.filter((v) => (online || v.local) && inChip(v) && match(v))
  const shortList = online ? shorts.filter((v) => inChip(v) && match(v)) : []

  if (long.length === 0 && shorts.length === 0) {
    return <EmptyShelf pid={profile.id} title="Your shelf is empty" text="A grown-up chooses the videos that go here. Ask one to add some." games={games} />
  }
  return (
    <>
      {!q && (
        <section className="welcome">
          <img src="./mascot/waving.png" alt="" width={72} height={72} />
          <div>
            <p className="welcome-title">Hi {profile.name}!</p>
            <p className="welcome-sub">What shall we watch?</p>
          </div>
          {games && <PlayGame pid={profile.id} className="btn btn-primary welcome-play" />}
        </section>
      )}
      {!q && (channels.length > 1 || favs.length > 0 || myCats.length > 0) && (
        <div className="chips" role="group" aria-label="Filter by topic or channel">
          <button className={chip === 'all' ? 'chip active' : 'chip'} aria-pressed={chip === 'all'} onClick={() => setChip('all')}>
            All
          </button>
          {favs.length > 0 && (
            <button className={chip === 'fav' ? 'chip active' : 'chip'} aria-pressed={chip === 'fav'} onClick={() => setChip('fav')}>
              Favourites
            </button>
          )}
          {myCats.map((c) => (
            <button key={c.id} className={chip === `cat:${c.id}` ? 'chip active' : 'chip'} aria-pressed={chip === `cat:${c.id}`} onClick={() => setChip(`cat:${c.id}`)}>
              {c.label}
            </button>
          ))}
          {myCats.length > 0 && channels.length > 1 && <span className="chip-sep" aria-hidden="true" />}
          {channels.map((c) => (
            <button key={c.key} className={chip === c.key ? 'chip active' : 'chip'} aria-pressed={chip === c.key} onClick={() => setChip(c.key)}>
              {c.name}
            </button>
          ))}
        </div>
      )}
      {!online && <p className="notice notice-info offline" role="status">No internet right now. {videos.length ? 'These play without it.' : 'Your videos come back when it does.'}{games && ' The games work too.'}</p>}
      {q && <h1 className="page-title">Results for “{query}”</h1>}
      {videos.length + shortList.length === 0 ? online && (
        <p className="muted pad-top">Nothing on your shelf matches that.</p>
      ) : (
        <div className="grid">
          {videos.map((v, i) => (
            <Fragment key={v.id}>
              {i === SHELF_AFTER && shortList.length > 0 && (
                <div className="grid-full">
                  <ShortsShelf shorts={shortList} pid={profile.id} />
                </div>
              )}
              <VideoCard video={v} pid={profile.id} />
            </Fragment>
          ))}
          {videos.length <= SHELF_AFTER && shortList.length > 0 && (
            <div className="grid-full">
              <ShortsShelf shorts={shortList} pid={profile.id} />
            </div>
          )}
        </div>
      )}
    </>
  )
}
