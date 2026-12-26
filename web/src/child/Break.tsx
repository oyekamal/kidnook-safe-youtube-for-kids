import { Logo } from '../ui/Logo'
import { useStore } from '../lib/store'
import type { Profile } from '../lib/types'

/** "Time for a break": replaces the whole child screen (so no player can be on it). */
export function BreakScreen({ profile }: { profile: Profile }) {
  const { state } = useStore()
  const mins = profile.dailyLimitMin
  return (
    <div className="stagebg">
      <header className="brandbar">
        <Logo size={32} />
      </header>
      <main className="break">
        <section className="break-card">
          <img src="./mascot/waving.png" alt="" width={168} height={168} />
          <h1>Time for a break</h1>
          <p>
            {profile.name}, you have watched your {mins} {mins === 1 ? 'minute' : 'minutes'} for today. Go play, draw or read, and come back tomorrow.
          </p>
          <div className="stage-actions">
            <a className="btn btn-primary" href={`#/gate/bonus/${profile.id}`}>
              Grown-up: add 5 minutes
            </a>
            {state.profiles.length > 1 && (
              <a className="btn btn-secondary" href={`#/gate/switch/${profile.id}`}>
                Grown-up: switch child
              </a>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
