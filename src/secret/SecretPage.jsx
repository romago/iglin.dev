import { useEffect, useState } from 'react'
import Header from '../components/Header'
import ContactDialog from '../components/ContactDialog'
import BotCheckNote from '../components/BotCheckNote'
import { apiEnabled, post, useTurnstile } from '../lib/api'
import { decrypt, encrypt } from './crypto'
import '../components/Hero.css'
import '../components/Estimate.css'
import './Secret.css'

const MAX = 10_000
const LIFETIMES = [
  { ttl: 3600, label: '1 hour' },
  { ttl: 86400, label: '1 day' },
  { ttl: 7 * 86400, label: '7 days' },
]

// A secret link ends in #<id>.<key>. Other hashes (#contact) are not links.
const readLink = () => {
  const m = window.location.hash.match(/^#([A-Za-z0-9_-]{22})\.([A-Za-z0-9_-]{43})$/)
  return m && { id: m[1], key: m[2] }
}

function CopyButton({ text, label }) {
  const [status, setStatus] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied')
    } catch {
      setStatus('Copy failed, select the text instead')
    }
    setTimeout(() => setStatus(''), 2500)
  }
  return (
    <button type="button" className="est-btn" onClick={copy}>
      <span aria-live="polite">{status || label}</span>
    </button>
  )
}

function Create() {
  const [text, setText] = useState('')
  const [ttl, setTtl] = useState(86400)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [created, setCreated] = useState(null)
  const turnstile = useTurnstile('secret')

  const submit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return setError('Type or paste the secret first.')
    if (!turnstile.token) return setError(turnstile.notReady)
    setBusy(true)
    setError('')
    try {
      const { data, key } = await encrypt(text)
      const { id } = await post('/secret', { data, ttl, turnstileToken: turnstile.token }, 'id')
      setCreated({ url: `${window.location.origin}/secret/#${id}.${key}`, lifetime: LIFETIMES.find((l) => l.ttl === ttl).label })
      setText('')
    } catch (err) {
      setError(err.message)
    } finally {
      turnstile.reset()
      setBusy(false)
    }
  }

  // The form stays mounted (hidden) so its security check survives for the next secret.
  return (
    <>
      {created && (
        <div className="est-form secret-box">
          <label className="est-field">
            <span>Your one-time link</span>
            <input readOnly value={created.url} onFocus={(e) => e.target.select()} />
          </label>
          <p className="secret-note">It opens once and expires in {created.lifetime}. You won’t see it again after you leave this page.</p>
          <div className="secret-actions">
            <CopyButton text={created.url} label="Copy link" />
            <button type="button" className="est-btn est-btn--ghost" onClick={() => setCreated(null)}>New secret</button>
          </div>
        </div>
      )}
      <form className="est-form secret-box" onSubmit={submit} hidden={Boolean(created)} noValidate>
        <label className="est-field">
          <span>Your secret</span>
          <textarea rows={4} maxLength={MAX} value={text} onChange={(e) => setText(e.target.value)}
            placeholder="A password, a key or a private note" autoComplete="off" spellCheck="false" />
          <small className="est-count">{text.length.toLocaleString('en-US')} / {MAX.toLocaleString('en-US')}</small>
        </label>
        <fieldset className="secret-ttl">
          <legend>Link expires in</legend>
          {LIFETIMES.map((l) => (
            <label key={l.ttl}>
              <input type="radio" name="ttl" checked={ttl === l.ttl} onChange={() => setTtl(l.ttl)} />
              <span>{l.label}</span>
            </label>
          ))}
        </fieldset>
        <div ref={turnstile.ref} />
        <BotCheckNote turnstile={turnstile} />
        {error && <p className="est-error" role="alert">{error}</p>}
        <div className="secret-actions">
          <button type="submit" className="est-btn" disabled={busy || !apiEnabled}>{busy ? 'Encrypting…' : 'Create link'}</button>
        </div>
      </form>
    </>
  )
}

// A plain link, so it never competes with the one button that matters.
function NewSecretLink({ onClick }) {
  return (
    <p className="secret-own">
      <a href="/secret/" onClick={(e) => { e.preventDefault(); onClick() }}>Create your own secret link</a>
    </p>
  )
}

function Reveal({ link, onDone, onGone }) {
  const [secret, setSecret] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // Nothing is fetched until the click, so link previews in chat apps and mail scanners don't use up the secret.
  const reveal = async () => {
    // Checked before the request, because the server deletes the secret as it sends it.
    if (!window.crypto?.subtle) return setError('This browser can’t decrypt the secret. Open the link in an up-to-date browser.')
    setBusy(true)
    setError('')
    try {
      const { data } = await post('/secret/open', { id: link.id }, 'data')
      const text = await decrypt(data, link.key).catch(() => {
        // The server has already deleted it, so there is nothing to try again.
        onGone('The link was incomplete or changed, so the secret couldn’t be decrypted.')
        return null
      })
      if (text === null) return
      setSecret(text)
      window.history.replaceState(null, '', window.location.pathname)
    } catch (err) {
      // 404: already viewed or expired. Other errors (no connection, rate limit) can be retried.
      if (err.status === 404) onGone('It was already viewed, it expired, or the link is wrong.')
      else setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="est-form secret-box">
      {secret === null ? (
        <>
          <p className="secret-note">Someone sent you a secret. You can view it only once, so have a place ready to save it.</p>
          {error && <p className="est-error" role="alert">{error}</p>}
          <div className="secret-actions">
            <button type="button" className="est-btn" onClick={reveal} disabled={busy}>{busy ? 'Decrypting…' : 'Show secret'}</button>
          </div>
          <NewSecretLink onClick={onDone} />
        </>
      ) : (
        <>
          <label className="est-field">
            <span>The secret</span>
            <textarea rows={8} readOnly value={secret} />
          </label>
          <p className="secret-note">It has been deleted from the server. Save it now: it’s gone when you close this page.</p>
          <div className="secret-actions">
            <CopyButton text={secret} label="Copy secret" />
          </div>
          <NewSecretLink onClick={onDone} />
        </>
      )}
    </div>
  )
}

export default function SecretPage() {
  const [link, setLink] = useState(readLink)
  // Why the current link can't be shown, once we know it can't.
  const [gone, setGone] = useState('')

  useEffect(() => {
    // Another secret link pasted into the same tab. Other hash changes leave the page as it is.
    const onHash = () => {
      const next = readLink()
      if (!next) return
      setLink(next)
      setGone('')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const startOver = () => {
    window.history.replaceState(null, '', window.location.pathname)
    setLink(null)
    setGone('')
  }

  let title = 'Share a secret once'
  let lead = 'Send a password or a private note as a link that works only once. It’s encrypted in your browser, so the server never sees the text.'
  if (link) {
    title = 'You have a secret'
    lead = 'It was encrypted in the sender’s browser and is decrypted in yours.'
  }
  if (gone) {
    title = 'This secret is gone'
    lead = `${gone} Ask the sender for a new link.`
  }

  return (
    <div className="secret-page">
      <Header home="/" />
      <main>
        <section className="secret">
          <h1>{title}</h1>
          <p className="secret-lead">{lead}</p>
          {!link && <Create />}
          {link && !gone && <Reveal key={link.id} link={link} onDone={startOver} onGone={setGone} />}
          {gone && <NewSecretLink onClick={startOver} />}
        </section>
      </main>
      {/* A one-line footer instead of the site's large one, so the page fits the screen. */}
      <p className="secret-copyright">© {new Date().getFullYear()} Roman Iglin</p>
      <ContactDialog />
    </div>
  )
}
