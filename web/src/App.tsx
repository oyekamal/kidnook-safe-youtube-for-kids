import { useState } from 'react'
import { StoreProvider, useStore } from './lib/store'
import { go, useRoute } from './lib/router'
import { useBackgroundRefresh } from './lib/sync'
import { Gate } from './ui/Gate'
import { Setup } from './parent/Setup'
import { ParentApp } from './parent/ParentApp'
import { ChildApp } from './child/ChildApp'
import { Picker } from './child/Picker'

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
  useBackgroundRefresh()

  const [head, a, b] = route.path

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

  if (head === 'gate') {
    const bonus = a === 'bonus'
    const pid = b && b !== '-' ? b : undefined
    return (
      <Gate
        pin={state.pin}
        title={bonus ? 'Add 5 minutes' : 'Grown-ups'}
        onCancel={() => go(pid ? `/c/${pid}` : '/')}
        onUnlock={() => {
          if (bonus && pid) {
            addBonusMinutes(pid, 5)
            go(`/c/${pid}`)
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
          go('/')
        }}
      />
    )
  }

  if (head === 'c') return <ChildApp route={route} />
  return <Picker profiles={state.profiles} />
}
