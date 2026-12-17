import { useEffect, useRef, useState } from 'react'
import { apiEnabled, post, useTurnstile } from '../lib/api'
import { track } from '../lib/analytics'
import BotCheckNote from './BotCheckNote'
import { formatPrice } from '../services/packages'
import './Estimate.css'
import './RequestDialog.css'

// What the form asks for, by request.kind: a package (email is enough), a project on a service page, or a
// general message, where the sender may be a recruiter, so it also asks for a name.
const copy = {
  package: { kicker: 'Your package', placeholder: 'Your website, or any questions', note: 'You don’t pay anything now. I’ll reply by email within one business day.' },
  project: { kicker: 'Your project', placeholder: 'Your website, what you need, and a deadline if you have one', note: 'No obligation. I’ll reply by email within one business day.' },
  contact: { kicker: 'Contact', placeholder: 'Your project, the role or your question', note: 'I’ll reply by email within one business day.' },
}

// Mounted only while the dialog is open, so every opening starts clean and Turnstile loads on demand.
function RequestForm({ request, onClose }) {
  const isPackage = request.kind === 'package'
  const isContact = request.kind === 'contact'
  const text = copy[request.kind]
  const turnstile = useTurnstile(isPackage ? 'order' : 'contact')
  const { ref: turnstileRef, token, reset } = turnstile
  const [state, setState] = useState('idle') // idle | sending | sent
  const [error, setError] = useState('')

  const submit = async (ev) => {
    ev.preventDefault()
    const f = new FormData(ev.currentTarget)
    const email = f.get('email')
    const message = String(f.get('message')).trim()
    if (!apiEnabled) {
      window.location.href = `mailto:roman@iglin.dev?subject=${encodeURIComponent(request.title)}&body=${encodeURIComponent(message)}`
      return
    }
    if (!token) {
      setError(turnstile.notReady)
      return
    }
    setState('sending')
    setError('')
    const common = { email, company: f.get('company'), turnstileToken: token }
    try {
      if (isPackage) {
        const { service, pkg } = request
        await post('/order', { ...common, service: service.id, package: pkg.id, details: message })
        track('generate_lead', { method: 'package_popup', service: service.id, package: pkg.id, value: pkg.price, currency: 'USD' })
      } else if (isContact) {
        await post('/contact', { ...common, name: f.get('name'), message })
        track('generate_lead', { method: 'contact_form' })
      } else {
        await post('/contact', { ...common, page: request.slug, message })
        track('generate_lead', { method: 'project_popup', service: request.slug })
      }
      setState('sent')
    } catch (err) {
      setError(err.message)
      setState('idle')
      reset()
    }
  }

  if (state === 'sent') {
    return (
      <div className="req__body" role="status">
        <p className="req__kicker">{isContact ? 'Message sent ✓' : 'Request sent ✓'}</p>
        <h2 id="req-title" className="req__title">Thanks, I got it</h2>
        <p className="req__text">
          {isPackage
            ? `I’ll email you within one business day with a couple of questions and the next steps for ${request.title}. ${request.pkg.price === 0 ? 'No payment is required.' : 'You haven’t paid anything yet.'}`
            : 'I’ll read it and email you within one business day.'}
        </p>
        <button type="button" className="est-btn" onClick={onClose}>Close</button>
      </div>
    )
  }

  return (
    <form className="req__body" onSubmit={submit}>
      <div>
        <p className="req__kicker">{text.kicker}</p>
        <h2 id="req-title" className="req__title">{request.title}</h2>
        {isPackage && (
          <p className="req__price">
            {formatPrice(request.pkg.price)} <span>{request.pkg.price === 0 ? '· ' : 'one-time · '}Delivery in {request.pkg.days} {request.pkg.days === 1 ? 'day' : 'days'}</span>
          </p>
        )}
        {request.text && <p className="req__text">{request.text}</p>}
      </div>
      {isContact && (
        <label className="est-field">
          <span>Name</span>
          <input name="name" required minLength={2} maxLength={100} autoComplete="name" />
        </label>
      )}
      <label className="est-field">
        <span>Email</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label className="est-field">
        <span>Message {isPackage && <em>optional</em>}</span>
        <textarea
          name="message"
          rows={isPackage ? 3 : 4}
          required={!isPackage}
          minLength={isPackage ? undefined : 10}
          maxLength={3000}
          placeholder={isPackage && request.pkg.price === 0 ? 'Which page should I check? Paste its URL' : text.placeholder}
        />
      </label>
      <input name="company" className="est-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {apiEnabled && <div ref={turnstileRef} className="est-turnstile" />}
      <BotCheckNote turnstile={turnstile} />
      {error && <p className="est-error" role="alert">{error}</p>}
      <button type="submit" className="est-btn" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : isContact ? 'Send message' : 'Send request'}
      </button>
      <p className="req__note">{text.note}</p>
    </form>
  )
}

export default function RequestDialog({ request, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (request && !dialog.open) {
      dialog.showModal()
      // Start in the first field, except on touch screens, where the keyboard would cover the form.
      const touch = window.matchMedia('(hover: none)').matches
      ;(touch ? dialog : dialog.querySelector('input')).focus()
    }
    if (!request && dialog.open) dialog.close()
  }, [request])

  // The close event can arrive late, after the dialog is open again; then it is ignored.
  // Close on a press outside the form, not on a click: a text selection may end on the backdrop.
  return (
    <dialog
      ref={dialogRef}
      className="req"
      tabIndex={-1}
      aria-labelledby="req-title"
      onClose={(e) => !e.currentTarget.open && onClose()}
      onMouseDown={(e) => e.target === dialogRef.current && onClose()}
    >
      {request && (
        <>
          <button type="button" className="req__close" onClick={onClose} aria-label="Close">✕</button>
          <RequestForm request={request} onClose={onClose} />
        </>
      )}
    </dialog>
  )
}
