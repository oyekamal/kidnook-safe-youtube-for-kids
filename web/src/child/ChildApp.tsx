import { useEffect } from 'react'
import { useStore } from '../lib/store'
import { go, type Route } from '../lib/router'
import { ChildShell, type Section } from './Shell'
import { useLibrary } from './useLibrary'
import { Home } from './Home'
import { Watch } from './Watch'
import { Reel } from './Reel'
import { Channel } from './Channel'
import { BreakScreen } from './Break'
import type { Profile } from '../lib/types'
import { startKidMode } from '../lib/native'

export function ChildApp({ route }: { route: Route }) {
  const { state, remainingFor } = useStore()
  const profile = state.profiles.find((p) => p.id === route.path[1])
  useEffect(() => {
    if (!profile) go('/', true)
  }, [profile])
  useEffect(startKidMode, [])
  if (!profile) return null
  if (remainingFor(profile.id) <= 0) return <BreakScreen profile={profile} />
  return <ChildPages profile={profile} route={route} />
}

function ChildPages({ profile, route }: { profile: Profile; route: Route }) {
  const { state } = useStore()
  const lib = useLibrary(profile)
  const [, , page, arg] = route.path
  const section: Section = page === 'watch' ? 'watch' : page === 'shorts' ? 'shorts' : page === 'channel' ? 'channel' : 'home'
  const channelKey = page === 'channel' ? arg : undefined
  const query = route.query.get('q') ?? ''

  return (
    <ChildShell profile={profile} canSwitch={state.profiles.length > 1} section={section} channels={lib.channels} hasShorts={lib.shorts.length > 0} activeChannel={channelKey} query={query}>
      {section === 'home' && <Home profile={profile} long={lib.long} shorts={lib.shorts} channels={lib.channels} catsOf={lib.catsOf} query={query} />}
      {section === 'watch' && <Watch profile={profile} video={lib.long.find((v) => v.id === arg)} long={lib.long} full={route.query.has('full')} />}
      {section === 'shorts' && <Reel key={arg ?? 'reel'} profile={profile} shorts={lib.shorts} startId={arg} />}
      {section === 'channel' && <Channel profile={profile} channel={lib.channels.find((c) => c.key === channelKey)} long={lib.long} shorts={lib.shorts} />}
    </ChildShell>
  )
}
