import { useCallback, useEffect, useRef, useState } from 'react'

// Quick Estimate worker (estimate-api/). Without these (see .env.*) the forms fall back to email.
export const API = import.meta.env.VITE_ESTIMATE_API
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY
export const apiEnabled = Boolean(API && SITE_KEY)

const GENERIC_ERROR = 'Something went wrong. Please try again or email roman@iglin.dev.'

// `expect` names a field the reply must have (`ok` must be true), so a proxy page or an empty
// reply is never shown as success.
export async function post(path, data, expect = 'ok') {
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(90_000),
  }).catch((err) => {
    throw new Error(err.name === 'TimeoutError' ? 'The request took too long. Please try again.' : 'Couldn’t reach the server. Please try again.')
  })
  const out = await res.json().catch(() => null)
  if (!res.ok) throw Object.assign(new Error(out?.error || GENERIC_ERROR), { status: res.status })
  const valid = out && (expect === 'ok' ? out.ok === true : out[expect] != null)
  if (!valid) throw new Error(GENERIC_ERROR)
  return out
}

// Cloudflare's script, loaded once per page. A failed or stuck load is forgotten, so Retry loads it again.
let turnstileScript
function loadTurnstile() {
  turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    const fail = () => {
      clearTimeout(timer)
      s.remove()
      turnstileScript = undefined
      reject(new Error('Turnstile did not load'))
    }
    const timer = setTimeout(fail, 15_000)
    window.onTurnstileLoad = () => {
      clearTimeout(timer)
      resolve(window.turnstile)
    }
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad'
    s.async = true
    s.onerror = fail
    document.head.appendChild(s)
  })
  return turnstileScript
}

export const BOT_CHECK_WAIT = 'Please wait for the security check to finish.'
export const BOT_CHECK_FAILED = 'The security check didn’t load. Try again, or email me at roman@iglin.dev.'

// Renders a Turnstile widget into `ref` once it scrolls near the viewport,
// so visitors who never reach a form never load Cloudflare's script.
// `failed` turns on when the script is blocked or the check errors out; `retry` starts over.
export function useTurnstile(action) {
  const ref = useRef(null)
  const widget = useRef(null)
  const [token, setToken] = useState('')
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!apiEnabled || !el) return
    let cancelled = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        loadTurnstile().then(
          (turnstile) => {
            if (cancelled || widget.current !== null) return
            widget.current = turnstile.render(el, {
              sitekey: SITE_KEY,
              action,
              theme: 'dark',
              // Shows only when Cloudflare needs the visitor to click, so forms carry no empty box.
              appearance: 'interaction-only',
              callback: (t) => {
                setFailed(false)
                setToken(t)
              },
              'expired-callback': () => setToken(''),
              'error-callback': () => {
                setToken('')
                setFailed(true)
              },
            })
          },
          () => !cancelled && setFailed(true),
        )
      },
      { rootMargin: '600px 0px' },
    )
    observer.observe(el)
    return () => {
      cancelled = true
      observer.disconnect()
      if (widget.current !== null) {
        window.turnstile?.remove(widget.current)
        widget.current = null
      }
    }
  }, [action, attempt])

  // Tokens are single-use, so get a fresh one after every submit.
  const reset = useCallback(() => {
    setToken('')
    if (widget.current !== null) window.turnstile.reset(widget.current)
  }, [])

  const retry = useCallback(() => {
    setFailed(false)
    setToken('')
    setAttempt((n) => n + 1)
  }, [])

  // The message to show when someone submits before a token arrived.
  const notReady = failed ? BOT_CHECK_FAILED : BOT_CHECK_WAIT

  return { ref, token, reset, failed, retry, notReady }
}
