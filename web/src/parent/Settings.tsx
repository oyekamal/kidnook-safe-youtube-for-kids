import { useState } from 'react'
import { useStore } from '../lib/store'
import { API_KEY_HELP } from '../lib/youtube'
import { PinPad } from '../ui/Gate'
import { Field, Segmented, Toggle } from './widgets'
import { inApp, pinningOn, setPinning, useNative } from '../lib/native'

export function Settings() {
  const { state, apiKey, setApiKey, setTheme, setPin, resetAll } = useStore()
  const { tv } = useNative()
  const [key, setKey] = useState(apiKey)
  const [show, setShow] = useState(false)
  const [saved, setSaved] = useState(false)
  const [changingPin, setChangingPin] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [pinned, setPinned] = useState(pinningOn())

  return (
    <>
      <div className="page-head"><h1>Settings</h1></div>

      <section className="card form">
        <h2 className="section-title">Your data</h2>
        <p className="lead">Everything lives on this device: your PIN (scrambled), children, library and watch time. There is no account, no server and no tracking.</p>
        <p className="lead"><a href="https://oyekamal.github.io/kidnook-safe-youtube-for-kids/privacy.html" target="_blank" rel="noopener noreferrer">Privacy policy</a></p>
        {confirmReset ? (
          <div className="confirm" role="alert">
            <span>Erase everything, including the PIN?</span>
            <button className="btn btn-danger" onClick={() => { resetAll(); setApiKey(''); window.location.hash = '#/' }}>Erase</button>
            <button className="btn btn-quiet" onClick={() => setConfirmReset(false)}>Keep</button>
          </div>
        ) : (
          <button className="btn btn-danger-quiet" onClick={() => setConfirmReset(true)}>Erase all data and start over</button>
        )}
      </section>

      {inApp() && !tv && (
        <section className="card form">
          <h2 className="section-title">Screen pinning</h2>
          <p className="lead">While a child watches, Kidnook pins the screen so they cannot wander into other apps. To leave, open Grown-ups and tap “Unpin the screen”.</p>
          <p className="lead">If your phone has a screen lock, Android locks it each time you unpin. To stop that, open your phone’s settings, search for “pin”, and turn off “Ask for PIN before unpinning”. Or turn pinning off here.</p>
          <Toggle label="Pin the screen while children watch" checked={pinned} onChange={(v) => { setPinned(v); setPinning(v) }} />
        </section>
      )}

      <section className="card form">
        <h2 className="section-title">YouTube Data API key</h2>
        <p className="lead">
          Optional. Videos, Shorts and playlists work without it. You need it only to add a whole channel by its @name. The key is saved on this device only and is never sent anywhere except to Google’s YouTube API. <a href={API_KEY_HELP} target="_blank" rel="noreferrer">How to get a key</a>.
        </p>
        <Field label="API key">
          <form className="inline" onSubmit={(e) => { e.preventDefault(); setApiKey(key); setSaved(true) }}>
            <input className="input grow" type={show ? 'text' : 'password'} value={key} onChange={(e) => { setKey(e.target.value); setSaved(false) }} placeholder="Paste your key" autoComplete="off" spellCheck={false} aria-label="YouTube Data API key" />
            <button type="button" className="btn btn-quiet" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
            <button type="submit" className="btn btn-primary">Save</button>
          </form>
        </Field>
        {saved && <p className="hint" role="status">{key.trim() ? 'Key saved on this device.' : 'Key removed.'}</p>}
      </section>

      <section className="card form">
        <h2 className="section-title">Look</h2>
        <Field label="Theme">
          <Segmented label="Theme" value={state.settings.theme} onChange={setTheme} options={[{ value: 'system', label: tv ? 'Same as TV' : 'Same as phone' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
        </Field>
      </section>

      <section className="card form">
        <h2 className="section-title">PIN</h2>
        {changingPin ? <ChangePin onDone={async (p) => { if (p) await setPin(p); setChangingPin(false) }} /> : <button className="btn btn-secondary" onClick={() => setChangingPin(true)}>Change PIN</button>}
      </section>

      <section className="card form">
        <h2 className="section-title">Credits</h2>
        <p className="lead">Phonics sounds are cut from the <a href="https://doi.org/10.7488/ds/2645" target="_blank" rel="noopener noreferrer">CSTR VCTK Corpus 0.92</a> (Yamagishi, Veaux and MacDonald, University of Edinburgh), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. We cut, lengthened and levelled them. Game pictures are Fluent Emoji by Microsoft, MIT. The spoken prompts are a computer voice made with Kokoro-82M, Apache 2.0.</p>
      </section>

    </>
  )
}

function ChangePin({ onDone }: { onDone: (pin?: string) => void | Promise<void> }) {
  const [first, setFirst] = useState('')
  const [digits, setDigits] = useState('')
  const [error, setError] = useState('')
  const confirming = first.length === 4
  const press = (d: string) => {
    setError('')
    const next = (digits + d).slice(0, 4)
    setDigits(next)
    if (next.length < 4) return
    if (!confirming) { setFirst(next); setDigits('') }
    else if (next === first) void onDone(next)
    else { setError('Those two PINs are different. Start again.'); setFirst(''); setDigits('') }
  }
  return (
    <div className="center-col">
      <p className="lead">{confirming ? 'Enter the new PIN again.' : 'Enter a new 4-digit PIN.'}</p>
      <div className="pin-dots" role="img" aria-label={`${digits.length} of 4 digits entered`}>
        {[0, 1, 2, 3].map((i) => <span key={i} className={i < digits.length ? 'pin-dot filled' : 'pin-dot'} />)}
      </div>
      <p className="gate-hint" role="alert">{error}</p>
      <PinPad onDigit={press} onBackspace={() => setDigits((c) => c.slice(0, -1))} />
      <button className="btn btn-quiet" onClick={() => onDone()}>Cancel</button>
    </div>
  )
}
