import { useEffect, useRef, useState } from 'react'
import { apiEnabled, post, useTurnstile } from '../lib/api'
import { track } from '../lib/analytics'
import { formatPrice } from './packages'

// Mounted only while the dialog is open, so every opening starts clean and Turnstile loads on demand.
function RequestForm({ request, onClose }) {
  const isPackage = request.kind === 'package'
  const { ref: turnstileRef, token, reset } = useTurnstile(isPackage ? 'order' : 'contact')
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
      setError('Please wait for the bot check to finish.')
      return
    }
    setState('sending')
    setError('')
    const common = { quick: true, email, company: f.get('company'), turnstileToken: token }
    try {
      if (isPackage) {
        const { service, pkg } = request
        await post('/order', { ...common, service: service.id, package: pkg.id, details: message })
        track('generate_lead', { method: 'package_popup', service: service.id, package: pkg.id, value: pkg.price, currency: 'USD' })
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
        <p className="svc-order__kicker">Request sent ✓</p>
        <h2 id="req-title" className="req__title">Thanks, I got it</h2>
        <p className="req__text">
          {isPackage
            ? `I’ll email you within one business day with a couple of questions and the next steps for ${request.title}. You haven’t paid anything yet.`
            : 'I’ll read it and email you within one business day.'}
        </p>
        <button type="button" className="est-btn" onClick={onClose}>Close</button>
      </div>
    )
  }

  return (
    <form className="req__body" onSubmit={submit}>
      <div>
        <p className="svc-order__kicker">{isPackage ? 'Your package' : 'Your project'}</p>
        <h2 id="req-title" className="req__title">{request.title}</h2>
        {isPackage && (
          <p className="req__price">
            {formatPrice(request.pkg.price)} <span>one-time · {request.pkg.days} day{request.pkg.days === 1 ? '' : 's'}</span>
          </p>
        )}
      </div>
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
          placeholder={isPackage ? 'Your website, or any questions' : 'Your website, what you need, and a deadline if you have one'}
        />
      </label>
      <input name="company" className="est-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {apiEnabled && <div ref={turnstileRef} className="est-turnstile" />}
      {error && <p className="est-error" role="alert">{error}</p>}
      <button type="submit" className="est-btn" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send request'}
      </button>
      <p className="req__note">
        {isPackage ? 'You don’t pay anything now. I’ll reply by email within one business day.' : 'No obligation. I’ll reply by email within one business day.'}
      </p>
    </form>
  )
}

export default function RequestDialog({ request, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (request && !dialog.open) {
      dialog.showModal()
      // Start in the email field, except on touch screens, where the keyboard would cover the form.
      const touch = window.matchMedia('(hover: none)').matches
      ;(touch ? dialog : dialog.querySelector('[name=email]')).focus()
    }
    if (!request && dialog.open) dialog.close()
  }, [request])

  // Close on a press outside the form, not on a click: a text selection may end on the backdrop.
  return (
    <dialog
      ref={dialogRef}
      className="req"
      tabIndex={-1}
      aria-labelledby="req-title"
      onClose={onClose}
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
