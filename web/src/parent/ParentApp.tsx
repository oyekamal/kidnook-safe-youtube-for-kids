import type { ReactNode } from 'react'
import { unpinScreen, useNative } from '../lib/native'
import { Logo } from '../ui/Logo'
import { ArrowLeftIcon, FamilyIcon, GearIcon, PlusIcon, ShelfIcon } from '../ui/Icons'
import { useStore } from '../lib/store'
import type { Route } from '../lib/router'
import { Library } from './Library'
import { AddLink } from './AddLink'
import { Kids } from './Kids'
import { Settings } from './Settings'

const TABS = [
  { id: 'library', label: 'Library', icon: ShelfIcon },
  { id: 'add', label: 'Add videos', icon: PlusIcon },
  { id: 'kids', label: 'Children', icon: FamilyIcon },
  { id: 'settings', label: 'Settings', icon: GearIcon },
] as const

export function ParentApp({ route, onLeave }: { route: Route; onLeave: () => void }) {
  const { state } = useStore()
  const { pinned } = useNative()
  const tab = route.path[1] ?? 'library'
  let body: ReactNode
  if (tab === 'add') body = <AddLink />
  else if (tab === 'kids') body = <Kids />
  else if (tab === 'settings') body = <Settings />
  else body = <Library />
  return (
    <div className="parent">
      <header className="ptop">
        <Logo size={32} />
        <span className="ptop-tag">Grown-ups</span>
        <button className="btn btn-secondary ptop-leave" onClick={onLeave} disabled={state.profiles.length === 0}>
          <ArrowLeftIcon size={20} /> <span>Back to Kidnook</span>
        </button>
      </header>
      <nav className="ptabs" aria-label="Grown-ups">
        {TABS.map((t) => (
          <a key={t.id} href={`#/parent/${t.id}`} className={tab === t.id ? 'ptab active' : 'ptab'} aria-current={tab === t.id ? 'page' : undefined}>
            <t.icon size={20} /> {t.label}
          </a>
        ))}
      </nav>
      <main className={tab === 'add' ? 'pmain wide' : 'pmain'}>
        {pinned && (
          <div className="notice notice-info pinned">
            <span>The screen is pinned to Kidnook. Unpin it to use other apps. If your phone has a screen lock, Android will lock it when you unpin: that is normal, just unlock it again.</span>
            <button className="btn btn-secondary" onClick={unpinScreen}>Unpin the screen</button>
          </div>
        )}
        {body}
      </main>
    </div>
  )
}
