import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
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
  if (typeof window === 'undefined') return null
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

// The second line of every heading is dimmed.
function Title({ first, second }) {
  return (
    <h1>
      {first} <span>{second}</span>
    </h1>
  )
}

const STEPS = ['Encrypted in your browser before it is sent', 'The link shows the secret once', 'Deleted after viewing or when it expires']

// Creating a link: text and steps on the left, the form or the finished link on the right.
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

  return (
    <div className="secret-split">
      <div className="secret-intro">
        {created ? <Title first="Your link" second="is ready." /> : <Title first="Share a secret." second="It opens once." />}
        <p className="secret-lead">
          {created
            ? 'Copy it and send it to one person. You won’t see it again after you leave this page.'
            : 'Send a password or a private note as a link instead of leaving it in email or chat.'}
        </p>
      </div>
      <ol className="secret-steps">
        {STEPS.map((step, i) => (
          <li key={step}>
            <b aria-hidden="true">{`0${i + 1}`}</b>{' '}
            {step}
          </li>
        ))}
      </ol>
      <div className="secret-panel">
        {created && (
          <div className="secret-card">
            <label className="est-field">
              <span>One-time link</span>
              <input readOnly value={created.url} onFocus={(e) => e.target.select()} />
            </label>
            <p className="secret-note">Opens once. Expires in {created.lifetime}.</p>
            <CopyButton text={created.url} label="Copy link" />
            <NewSecretLink label="Create another secret link" onClick={() => setCreated(null)} />
          </div>
        )}
        {/* The form stays mounted (hidden) so its security check survives for the next secret. */}
        <form className="secret-card" onSubmit={submit} hidden={Boolean(created)} noValidate>
          <label className="est-field">
            <span>Your secret</span>
            <textarea rows={7} maxLength={MAX} value={text} onChange={(e) => setText(e.target.value)}
              placeholder="A password, a key or a private note" autoComplete="off" spellCheck="false" />
            {text.length > 0 && <small className="est-count">{text.length.toLocaleString('en-US')} / {MAX.toLocaleString('en-US')}</small>}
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
          <button type="submit" className="est-btn" disabled={busy || !apiEnabled}>{busy ? 'Encrypting…' : 'Create link →'}</button>
        </form>
      </div>
    </div>
  )
}

// A plain link, so it never competes with the one button that matters.
function NewSecretLink({ onClick, label = 'Create your own secret link' }) {
  return (
    <p className="secret-own">
      <a href="/secret/" onClick={(e) => { e.preventDefault(); onClick() }}>{label}</a>
    </p>
  )
}

// The recipient's side: the sealed card, then the secret itself, or a note that it is gone.
function Receive({ link, onNew }) {
  const [secret, setSecret] = useState(null)
  const [gone, setGone] = useState('')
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
        setGone('The link was incomplete or changed, so the secret couldn’t be decrypted.')
        return null
      })
      if (text === null) return
      setSecret(text)
      window.history.replaceState(null, '', window.location.pathname)
    } catch (err) {
      // 404: already viewed or expired. Other errors (no connection, rate limit) can be retried.
      if (err.status === 404) setGone('It was already viewed, it expired, or the link is wrong.')
      else setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (gone) {
    return (
      <div className="secret-center secret-center--gone">
        <Title first="This secret" second="is gone." />
        <p className="secret-lead">{gone} Ask the sender for a new link.</p>
        <NewSecretLink onClick={onNew} />
      </div>
    )
  }

  return (
    <div className="secret-center">
      {secret === null ? (
        <>
          <Title first="You have a secret." second="You can view it once." />
          <div className="secret-card secret-card--sealed">
            <div className="secret-mask" aria-hidden="true"><i /><i /><i /></div>
            <p className="secret-note">Have a place ready to save it. After you open it, it is deleted from the server.</p>
            {error && <p className="est-error" role="alert">{error}</p>}
            <button type="button" className="est-btn" onClick={reveal} disabled={busy}>{busy ? 'Decrypting…' : 'Show secret'}</button>
          </div>
        </>
      ) : (
        <>
          <Title first="Here is your secret." second="Save it now." />
          <div className="secret-card secret-card--open">
            <p className="secret-deleted">Deleted from the server</p>
            <textarea className="secret-text" aria-label="The secret" rows={6} readOnly value={secret} />
            <CopyButton text={secret} label="Copy secret" />
            <p className="secret-note">It’s gone when you close this page.</p>
          </div>
        </>
      )}
      <NewSecretLink onClick={onNew} />
    </div>
  )
}

const QUESTIONS = [
  {
    q: 'How does a one-time link work?',
    a: 'Type the text and choose how long the link should last: an hour, a day or a week. The first person to open the link and click “Show secret” sees it. At that moment it is deleted from the server.',
  },
  {
    q: 'Can you read what I send?',
    a: 'No. Your browser encrypts the text with AES-256 before it leaves your device. The key is the part of the link after #, and browsers never send that part to a server. All I store is text I can’t read.',
  },
  {
    q: 'What if nobody opens the link?',
    a: 'It stops working when the time you chose runs out, and the encrypted text is deleted within a day.',
  },
  {
    q: 'What if somebody else opens it first?',
    a: 'Your recipient will see that the secret is gone, so you’ll know. Change the password and send a new link.',
  },
  {
    q: 'What can I send?',
    a: 'Any text up to 10,000 characters: passwords, API keys, Wi-Fi details or private notes. It’s free, and there is no account to create. Files are not supported.',
  },
  {
    q: 'How do I make it even safer?',
    a: 'Send the link and the username separately, for example the link by email and the username by text message. The link alone doesn’t say what the password is for.',
  },
]

// For visitors who come from search and don't know the tool yet. Recipients of a secret never see it.
function About() {
  return (
    <section className="secret-about">
      <h2>How to send a password securely</h2>
      <p className="secret-lead">
        A password sent by email or chat stays there: in the sent folder, in the chat history, in the backups.
        Anyone who gets into that account later can find it. A one-time link stops working after it is opened, so there is nothing left to find.
      </p>
      <div className="secret-questions">
        {QUESTIONS.map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function SecretPage() {
  const [link, setLink] = useState(readLink)

  useEffect(() => {
    // Another secret link pasted into the same tab. Other hash changes leave the page as it is.
    const onHash = () => {
      const next = readLink()
      if (next) setLink(next)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const startOver = () => {
    window.history.replaceState(null, '', window.location.pathname)
    setLink(null)
  }

  return (
    <>
      <Header home="/" />
      <main>
        <section className="secret">
          {link ? <Receive key={link.id} link={link} onNew={startOver} /> : <Create />}
        </section>
        {!link && <About />}
      </main>
      <Footer />
    </>
  )
}
