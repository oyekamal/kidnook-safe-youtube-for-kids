import { useEffect, useState } from 'react'
import { StoreProvider, useStore } from './lib/store'
import { go, useRoute } from './lib/router'
import { startSpatialNavigation } from './lib/spatial'
import { useNative } from './lib/native'
import { useBackgroundRefresh } from './lib/sync'
import { Gate } from './ui/Gate'
import { Setup } from './parent/Setup'
import { ParentApp } from './parent/ParentApp'
import { ChildApp } from './child/ChildApp'
import { Picker } from './child/Picker'

const CHILD_KEY = 'kidnook.child'

export function App() {
  return (
    <StoreProvider>
      <Router />
    </StoreProvider>
  )
}

function Router() {
  const route = useRoute()
  const { state, addBonusMinutes } = useStore()
  // Stays true until the page is closed or the grown-up leaves, so moving between parent tabs never asks again.
  const [unlocked, setUnlocked] = useState(false)
  // The first-run wizard owns the screen until the grown-up finishes it.
  const [wizard, setWizard] = useState(() => !state.pin || state.profiles.length === 0)
  // The child whose shelf is open. Changing to another child needs the PIN, so a little one cannot open a big one's shelf.
  const [child, setChild] = useState(() => localStorage.getItem(CHILD_KEY))
  const { tv, shared } = useNative()
  useBackgroundRefresh()
  useEffect(() => (tv ? startSpatialNavigation() : undefined), [tv])

  const [head, a, b] = route.path
  const lockedTo = state.profiles.length > 1 && state.profiles.some((p) => p.id === child) ? child : null
  const ready = !wizard && !!state.pin

  useEffect(() => {
    if (child) localStorage.setItem(CHILD_KEY, child)
    else localStorage.removeItem(CHILD_KEY)
  }, [child])
  useEffect(() => {
    if (!ready) return
    if (head === 'c' && a && !lockedTo) setChild(a)
    if (!head && lockedTo) go(`/c/${lockedTo}`, true)
  }, [ready, head, a, lockedTo])
  // Leaving the grown-ups area any way at all (the Back button too) locks it again. Only on a move, so finishing setup stays unlocked.
  useEffect(() => {
    if (head !== 'parent' && head !== 'gate') setUnlocked(false)
  }, [head])
  // A link shared from the YouTube app goes to Add videos, through the PIN.
  useEffect(() => {
    if (ready && shared) go('/parent/add')
  }, [ready, shared])

  if (wizard || !state.pin) {
    return (
      <Setup
        onUnlock={() => {
          setUnlocked(true)
          setWizard(false)
        }}
      />
    )
  }

  const switching = head === 'c' && !!lockedTo && a !== lockedTo
  if (head === 'gate' || switching) {
    const bonus = a === 'bonus'
    const change = switching || a === 'switch'
    const pid = switching ? lockedTo : b && b !== '-' ? b : undefined
    return (
      <Gate
        pin={state.pin}
        title={bonus ? 'Add 5 minutes' : change ? 'Switch child' : 'Grown-ups'}
        onCancel={() => go(pid ? `/c/${pid}` : '/')}
        onUnlock={() => {
          if (bonus && pid) {
            addBonusMinutes(pid, 5)
            go(`/c/${pid}`)
          } else if (change) {
            setChild(null)
            go('/')
          } else {
            setUnlocked(true)
            go('/parent')
          }
        }}
      />
    )
  }

  if (head === 'parent') {
    if (!unlocked) return <Gate pin={state.pin} title="Grown-ups" onCancel={() => go('/')} onUnlock={() => setUnlocked(true)} />
    return (
      <ParentApp
        route={route}
        onLeave={() => {
          setUnlocked(false)
          setChild(null) // the grown-up is holding the device: let them hand it to either child
          go('/')
        }}
      />
    )
  }

  if (head === 'c') return <ChildApp route={route} />
  return <Picker profiles={state.profiles} />
}
