import type { ReactNode } from 'react'
import { Logo } from '../ui/Logo'
import { ProfileAvatar, ChannelAvatar } from '../ui/Avatar'
import { ClipIcon, GameIcon, HomeIcon, LockIcon, SearchIcon } from '../ui/Icons'
import { go } from '../lib/router'
import type { Profile } from '../lib/types'
import type { ChannelEntry } from './useLibrary'

export type Section = 'home' | 'shorts' | 'channel' | 'watch' | 'games'

interface Props {
  profile: Profile
  /** There is more than one child, so the picture leads to the PIN and then the picker. */
  canSwitch: boolean
  section: Section
  channels: ChannelEntry[]
  hasShorts: boolean
  activeChannel?: string
  query?: string
  children: ReactNode
}

/** The child-side frame: top bar, side rail on wide screens, tab bar on phones. */
export function ChildShell({ profile, canSwitch, section, channels, hasShorts, activeChannel, query = '', children }: Props) {
  const pid = profile.id
  const wide = section === 'watch' || section === 'shorts'
  return (
    <div className={wide ? "shell shell-focus" : "shell"} data-age={profile.age} data-section={section}>
      <header className="topbar">
        <a href={`#/c/${pid}`} className="topbar-logo" aria-label="Kidnook home">
          <Logo size={32} />
        </a>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            const q = String(new FormData(e.currentTarget).get('q') ?? '').trim()
            go(`/c/${pid}${q ? `?q=${encodeURIComponent(q)}` : ''}`)
          }}
        >
          <input name="q" type="search" defaultValue={query} key={query} placeholder="Search your shelf" aria-label="Search your shelf" autoComplete="off" />
          <button type="submit" aria-label="Search">
            <SearchIcon size={22} />
          </button>
        </form>
        <div className="topbar-actions">
          <a className="btn btn-quiet topbar-lock" href={`#/gate/parent/${pid}`}>
            <LockIcon size={20} />
            <span>Grown-ups</span>
          </a>
          {canSwitch ? (
            <a className="topbar-profile" href={`#/gate/switch/${pid}`} aria-label={`${profile.name} is watching. Switch child, for grown-ups`}>
              <ProfileAvatar name={profile.name} color={profile.color} size={40} />
            </a>
          ) : (
            <span className="topbar-profile"><ProfileAvatar name={profile.name} color={profile.color} size={40} /></span>
          )}
        </div>
      </header>

      {!wide && (
        <nav className="rail" aria-label="Shelf">
          <a href={`#/c/${pid}`} className={section === 'home' ? 'rail-item active' : 'rail-item'} aria-current={section === 'home' ? 'page' : undefined}>
            <HomeIcon size={22} /> Home
          </a>
          {hasShorts && (
            <a href={`#/c/${pid}/shorts`} className="rail-item">
              <ClipIcon size={22} /> Shorts
            </a>
          )}
          {profile.games !== false && (
            <a href={`#/c/${pid}/games`} className={section === 'games' ? 'rail-item active' : 'rail-item'} aria-current={section === 'games' ? 'page' : undefined}>
              <GameIcon size={22} /> Games
            </a>
          )}
          {channels.length > 0 && <h2 className="rail-head">Channels</h2>}
          {channels.map((c) => (
            <a key={c.key} href={`#/c/${pid}/channel/${encodeURIComponent(c.key)}`} className={activeChannel === c.key ? 'rail-item active' : 'rail-item'}>
              <ChannelAvatar name={c.name} url={c.avatarUrl} size={24} />
              <span className="rail-name">{c.name}</span>
            </a>
          ))}
        </nav>
      )}

      <main className="content" id="main">
        {children}
      </main>

      <nav className="tabbar" aria-label="Main">
        <a href={`#/c/${pid}`} className={section === 'home' ? 'tab active' : 'tab'}>
          <HomeIcon size={24} />
          Home
        </a>
        {hasShorts && (
          <a href={`#/c/${pid}/shorts`} className={section === 'shorts' ? 'tab active' : 'tab'}>
            <ClipIcon size={24} />
            Shorts
          </a>
        )}
        {profile.games !== false && (
          <a href={`#/c/${pid}/games`} className={section === 'games' ? 'tab active' : 'tab'}>
            <GameIcon size={24} />
            Games
          </a>
        )}
        <a href={`#/gate/parent/${pid}`} className="tab">
          <LockIcon size={24} />
          Grown-ups
        </a>
      </nav>
    </div>
  )
}
