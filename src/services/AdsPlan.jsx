import { useRef, useState } from 'react'
import { apiEnabled, post, useTurnstile } from '../lib/api'
import { track } from '../lib/analytics'
import BotCheckNote from '../components/BotCheckNote'
import { formatPrice, googleAds } from './packages'

// Same options as in estimate-api/src/ads.js, which checks them.
const needs = ['New campaign', 'Fix or restart my ads', 'Just conversion tracking']
const accounts = ['No account yet', 'Have one, ads paused', 'Ads running now']
const pages = ['Ready', 'Not sure', 'No page yet']
const budgets = ['Under $500', '$500–1,500', '$1,500–5,000', 'Over $5,000']
const MAX_DESCRIPTION = 3000

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="est-group">
      <legend>{legend}</legend>
      <div className="est-chips">
        {options.map((o) => (
          <label key={o} className="est-chip">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Plan({ plan, ticket, onRestart }) {
  const [picked, setPicked] = useState(plan.package)
  const [state, setState] = useState('idle') // idle | sending | sent
  const [error, setError] = useState('')
  const pkg = googleAds.packages.find((p) => p.id === picked)
  const price = formatPrice(pkg.price)
  // The AI's reason and ad groups belong to the package it suggested; say so when the visitor picks another.
  const suggested = googleAds.packages.find((p) => p.id === plan.package)
  const isSuggested = picked === plan.package
  const showGroups = pkg.id !== 'starter' && plan.ad_groups.length > 0

  const send = async (ev) => {
    ev.preventDefault()
    const f = new FormData(ev.currentTarget)
    setState('sending')
    setError('')
    try {
      await post('/ads-order', {
        ticket,
        package: pkg.id,
        name: f.get('name'),
        email: f.get('email'),
        message: f.get('message'),
        company: f.get('company'),
      })
      setState('sent')
      track('generate_lead', { method: 'ads_order', service: googleAds.id, package: pkg.id, value: pkg.price, currency: 'USD' })
    } catch (err) {
      setError(err.message)
      setState('idle')
    }
  }

  if (state === 'sent') {
    return (
      <div className="est-result" role="status">
        <p className="est-result__kicker">Request sent ✓</p>
        <h3 className="est-result__title">{pkg.name} · {price}</h3>
        <p className="est-result__summary">
          I’ll go over your site, your market and Google’s ad policies and reply by email within one business day.
          If it’s a good fit, you’ll get a payment link and the steps to give me access. You haven’t paid anything yet.
        </p>
      </div>
    )
  }

  return (
    <div className="est-result" aria-live="polite">
      <div className="est-result__head">
        <div>
          <p className="est-result__kicker">{isSuggested ? 'Your plan' : 'Your pick'} · {plan.business}</p>
          <h3 className="est-result__title">{pkg.name} · {price}</h3>
        </div>
        <span className="est-badge">✦ AI draft</span>
      </div>

      <p className="est-result__summary">
        {isSuggested ? plan.reason : `I suggested ${suggested.name} (${formatPrice(suggested.price)}) because: ${plan.reason}`}
      </p>

      <div className="est-result__grid">
        {showGroups && (
          <div>
            <h4 className="est-result__subtitle">Draft ad groups</h4>
            <ul className="ads-groups">
              {plan.ad_groups.map((g) => (
                <li key={g.name}>
                  <strong>{g.name}</strong>
                  <span>{g.keywords.join(' · ')}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          {plan.heads_up.length > 0 && (
            <>
              <h4 className="est-result__subtitle">Good to know</h4>
              <ul className="est-notes">{plan.heads_up.map((n) => <li key={n}>{n}</li>)}</ul>
            </>
          )}
          {plan.questions.length > 0 && (
            <>
              <h4 className="est-result__subtitle">Questions I’ll have for you</h4>
              <ul className="est-notes">{plan.questions.map((q) => <li key={q}>{q}</li>)}</ul>
            </>
          )}
        </div>
      </div>

      <p className="est-disclaimer">
        AI drafted this from your description, but the price is fixed. I put together the final keywords
        and ads myself, and you approve them before launch.
      </p>

      <form className="est-contact" onSubmit={send}>
        <fieldset className="ads-pick">
          <legend>Your package</legend>
          {googleAds.packages.map((p) => (
            <label key={p.id}>
              <input type="radio" name="package" value={p.id} checked={p.id === picked} onChange={() => setPicked(p.id)} />
              <span className="ads-pick__box">
                <span className="ads-pick__name">{p.name}</span>
                <span className="ads-pick__price">{formatPrice(p.price)}</span>
                <span className="ads-pick__tag">{p.id === plan.package ? 'Suggested for you' : `${p.days} days`}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <div className="est-contact__fields">
          <label className="est-field">
            <span>Name</span>
            <input name="name" required minLength={2} maxLength={100} autoComplete="name" />
          </label>
          <label className="est-field">
            <span>Email</span>
            <input name="email" type="email" required maxLength={200} autoComplete="email" />
          </label>
        </div>
        <label className="est-field">
          <span>Anything to add? <em>optional</em></span>
          <textarea name="message" rows={2} maxLength={1000} />
        </label>
        <input name="company" className="est-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {error && <p className="est-error" role="alert">{error}</p>}
        <div className="est-actions">
          <button type="submit" className="est-btn" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : `Request setup · ${price}`}
          </button>
          <button type="button" className="est-btn est-btn--ghost" onClick={onRestart}>Change my answers</button>
        </div>
        <p className="svc-form__note">You don’t pay anything now. Payment comes after I confirm the setup is a good fit for your business.</p>
      </form>
    </div>
  )
}

// Google Ads page: a short form -> the worker picks one of the fixed packages and AI drafts ad groups -> request.
export default function AdsPlan() {
  const turnstile = useTurnstile('ads')
  const [need, setNeed] = useState(needs[0])
  const [account, setAccount] = useState(accounts[0])
  const [page, setPage] = useState(pages[1])
  const [budget, setBudget] = useState(budgets[1])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const sectionRef = useRef(null)
  const toTop = () => sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const submit = async (ev) => {
    ev.preventDefault()
    const f = new FormData(ev.currentTarget)
    const description = String(f.get('description')).trim()
    const website = String(f.get('website')).trim()

    if (!apiEnabled) {
      const body = `Need: ${need}\nAccount: ${account}\nLanding page: ${page}\nMonthly budget: ${budget}\nWebsite: ${website || '—'}\n\n${description}`
      window.location.href = `mailto:roman@iglin.dev?subject=${encodeURIComponent('Google Ads setup')}&body=${encodeURIComponent(body)}`
      return
    }
    if (!turnstile.token) {
      setError(turnstile.notReady)
      return
    }

    setLoading(true)
    setError('')
    try {
      const out = await post('/ads-plan', { need, account, page, budget, website, description, company: f.get('company'), turnstileToken: turnstile.token }, 'ticket')
      if (!out.plan?.package) throw new Error('Something went wrong. Please try again or email roman@iglin.dev.')
      setResult(out)
      track('ads_plan', { need })
      toTop()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      turnstile.reset()
    }
  }

  const restart = () => {
    setResult(null)
    toTop()
  }

  return (
    <section id="plan" ref={sectionRef} className="est ads-plan">
      <div className="section np-section">
        <h2 className="section-title">Get your Google Ads setup plan and price</h2>
        <p className="est-intro">
          Answer a few short questions. You’ll get a package recommendation and a fixed price. For Search campaigns,
          you’ll also see draft ad groups.
        </p>

        <form className="est-form" onSubmit={submit} hidden={Boolean(result)}>
          <Choice legend="What do you need?" name="need" options={needs} value={need} onChange={setNeed} />

          <label className="est-field">
            <span>What do you sell, and where?</span>
            <textarea
              name="description"
              rows={5}
              required
              minLength={30}
              maxLength={MAX_DESCRIPTION}
              placeholder="For example: emergency plumbing in Atlanta and the northern suburbs. The best jobs are water heaters and sewer lines. People usually call us."
            />
          </label>

          <div className="est-row">
            <label className="est-field">
              <span>Website <em>optional</em></span>
              <input name="website" type="text" inputMode="url" maxLength={200} placeholder="example.com" />
            </label>
            <Choice legend="Landing page" name="page" options={pages} value={page} onChange={setPage} />
          </div>

          <div className="est-row">
            <Choice legend="Google Ads account" name="account" options={accounts} value={account} onChange={setAccount} />
            <Choice legend="Monthly ad budget" name="budget" options={budgets} value={budget} onChange={setBudget} />
          </div>

          <input name="company" className="est-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="est-submit">
            {apiEnabled && <div ref={turnstile.ref} className="est-turnstile" />}
            <button type="submit" className="est-btn" disabled={loading}>
              {loading ? 'Drafting…' : apiEnabled ? 'Get my plan →' : 'Email this to Roman →'}
            </button>
          </div>
          <p className="est-privacy">
            AI reads your answers to suggest a package. I keep a copy of the request and the plan, even if you
            don’t leave an email. Please leave out passwords and confidential details.
          </p>
          {loading && <p className="est-loading">Reading your answers and drafting ad groups…</p>}
          <BotCheckNote turnstile={turnstile} />
          {error && <p className="est-error" role="alert">{error}</p>}
        </form>

        {result && <Plan plan={result.plan} ticket={result.ticket} onRestart={restart} />}
      </div>
    </section>
  )
}
