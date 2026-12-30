// Quick Estimate API for iglin.dev.
// POST /estimate  Turnstile-checked project description -> AI estimate + signed ticket; emails Roman.
// POST /send      ticket + visitor name and email -> emails Roman the project as a lead.
// POST /contact   Turnstile-checked contact form -> emails Roman the message.
// POST /ads-plan  Turnstile-checked Google Ads form -> fixed package, AI-drafted ad groups + signed ticket.
// POST /ads-order ticket + package + name and email -> emails Roman the request.
// POST /secret      Turnstile-checked, browser-encrypted one-time secret -> its id.
// POST /secret/open id -> the encrypted secret, deleted in the same statement.
import Anthropic from '@anthropic-ai/sdk'
import { WorkerMailer } from 'worker-mailer'
// Shared with the /services page, so prices in order emails come from the same list.
import { findPackage, formatPrice, googleAds } from '../../src/services/packages.js'
import { nicheNav } from '../../src/services/nav.js'
import { ADS_PROMPT, ADS_SCHEMA, adsInput, adsLeadHtml, adsUserPrompt, mockAds, normalizeAds, pickAdsPackage } from './ads.js'

const TICKET_TTL_MS = 2 * 60 * 60 * 1000
// Long enough for a full scope document pasted from a PDF (~3,000 words).
const MAX_DESCRIPTION = 20_000
// The site form no longer asks for the type; the model picks it from the description.
// A known type sent by an older page is still passed to the model as a hint.
const PROJECT_TYPES = ['New website', 'Redesign', 'E-commerce', 'Web app or CRM', 'Speed & SEO', 'Integration / API', 'Support', 'Other']
const TIMELINES = ['ASAP', '1–2 months', 'Flexible']

const ESTIMATE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['is_project', 'project_type', 'title', 'summary', 'complexity', 'items', 'timeline_weeks_min', 'timeline_weeks_max', 'stack', 'assumptions', 'questions'],
  properties: {
    is_project: { type: 'boolean', description: 'false if the text is not a real web project request (spam, jokes, unrelated questions)' },
    project_type: { type: 'string', enum: PROJECT_TYPES, description: 'The category that best fits the request' },
    title: { type: 'string', description: 'Short project name, up to 8 words' },
    summary: { type: 'string', description: 'Two or three sentences: what will be built and the approach' },
    complexity: { type: 'string', enum: ['small', 'medium', 'large'] },
    items: {
      type: 'array',
      description: '3 to 10 work items that together cover the whole project, including QA and launch',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['task', 'hours_min', 'hours_max'],
        properties: {
          task: { type: 'string' },
          hours_min: { type: 'number' },
          hours_max: { type: 'number' },
        },
      },
    },
    timeline_weeks_min: { type: 'number' },
    timeline_weeks_max: { type: 'number' },
    stack: { type: 'array', items: { type: 'string' }, description: 'Recommended technologies, up to 6' },
    assumptions: { type: 'array', items: { type: 'string' }, description: 'Up to 4 assumptions the estimate depends on' },
    questions: { type: 'array', items: { type: 'string' }, description: 'Up to 3 questions that would make the estimate exact' },
  },
}

const SYSTEM_PROMPT = `You estimate web development projects for Roman Iglin, a senior freelance web developer with 15+ years of experience (since 2010).
Roman works alone, without an agency team. His strengths: WordPress (custom themes and plugins, ACF, Elementor, Beaver Builder), Drupal and Drupal Commerce, PHP, JavaScript, React, REST/SOAP API integrations (QuickBooks, Marketo, HubSpot, Google APIs, payment and CRM systems), Core Web Vitals and speed optimization, technical SEO, multilingual sites, server setup and migrations (Linux, Nginx, DigitalOcean, WP Engine).
Real reference points from his work: a full redesign of a small business WordPress site with landing pages took about 80-120 hours; a speed optimization of one landing page from Lighthouse 33 to 98 took about 15-25 hours; a custom QuickBooks Desktop integration took about 120-160 hours; migrating a 20-page site to a new design with scripts took about 60-90 hours.

Estimate the hours Roman himself would need, honestly and realistically, the way an experienced developer quotes a client:
- Split the work into 3-10 concrete items, always including project setup, QA / cross-browser testing and launch.
- Give each item a min-max range; the max should usually be 20-50% above the min. Do not pad wildly and do not lowball.
- Design work: if the client has no design, include a design item (Roman designs in Figma himself).
- Content writing, paid plugins, hosting and stock photos are not included unless asked; mention this in assumptions.
- If the description is vague, assume the most common version of such a project and say so in assumptions.
- If the client pasted a full scope document with several phases, estimate the whole scope and name the phases in the summary (no hour or price numbers in the summary).
- Timeline assumes Roman works on it part-time alongside other clients, roughly 20 hours a week.
- Never give prices or money amounts; the server converts hours to cost.
Write every text field in the same language the client used; in English, write natural American English. Return only JSON matching the schema.
If the text is not a genuine web project request, set is_project to false and leave items empty.`

export default {
  // Daily cron (wrangler.toml): removes secrets that expired unread.
  async scheduled(event, env) {
    await deleteExpiredSecrets(env)
  },

  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || ''
    const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
    const cors = allowed.includes(origin)
      ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }
      : null

    if (!cors) return new Response('Forbidden', { status: 403 })
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })

    const json = (data, status = 200) => Response.json(data, { status, headers: cors })
    const { pathname } = new URL(request.url)
    if (pathname === '/visits' && ['GET', 'POST'].includes(request.method)) {
      try {
        return json(await handleVisits(request, env, ctx))
      } catch (err) {
        console.error(err)
        return json({ error: 'Unavailable' }, 503)
      }
    }
    if (request.method !== 'POST' || !['/estimate', '/send', '/contact', '/order', '/ads-plan', '/ads-order', '/secret', '/secret/open'].includes(pathname)) return json({ error: 'Not found' }, 404)

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    const { success } = await env.LIMITER.limit({ key: `${pathname}:${ip}` })
    if (!success) return json({ error: 'Too many requests. Please try again in a minute.' }, 429)

    let body
    try {
      body = await request.json()
    } catch {
      return json({ error: 'Invalid request.' }, 400)
    }
    // Honeypot: real visitors never see this field.
    if (body.company) return json({ error: 'Invalid request.' }, 400)

    try {
      if (pathname === '/estimate') return json(await handleEstimate(body, env, ctx, ip, request))
      if (pathname === '/contact') return json(await handleContact(body, env, ctx, ip, request))
      if (pathname === '/order') return json(await handleOrder(body, env, ctx, ip, request))
      if (pathname === '/ads-plan') return json(await handleAdsPlan(body, env, ctx, ip, request))
      if (pathname === '/ads-order') return json(await handleAdsOrder(body, env, ctx, request))
      if (pathname === '/secret') return json(await handleSecretCreate(body, env, ctx, ip))
      if (pathname === '/secret/open') {
        const data = await takeSecret(body, env)
        return data ? json({ data }) : json({ error: 'This secret is gone. It was already viewed, it expired, or the link is wrong.' }, 404)
      }
      return json(await handleSend(body, env, ctx, request))
    } catch (err) {
      if (err instanceof UserError) return json({ error: err.message }, 400)
      console.error(err)
      return json({ error: 'Something went wrong. Please try again or email roman@iglin.dev.' }, 500)
    }
  },
}

class UserError extends Error {}

// Test tools and bots often look like a normal phone in the browser (PageSpeed Insights, Search Console's
// live test), so the visit counter also skips cloud networks, where people don't browse from.
const CLOUD_ASNS = new Set([
  15169, 396982, 19527, // Google
  8075, // Microsoft (Bing, Azure)
  16509, 14618, // Amazon
  32934, // Meta
  14061, // DigitalOcean
  16276, // OVH
  24940, 213230, // Hetzner
  63949, // Akamai Linode
  20473, // Vultr
  31898, // Oracle Cloud
  45102, 37963, // Alibaba
  132203, 45090, // Tencent
])
const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|inspectiontool|googleother|gtmetrix|pingdom|python|curl|wget/i
const isBotRequest = (request) =>
  CLOUD_ASNS.has(request.cf?.asn) || BOT_UA.test((request.headers.get('User-Agent') || 'bot').replace(/cubot/gi, ''))

// Footer visit counter: visits to iglin.dev since midnight in VISITS_TIMEZONE.
// POST counts a visit (the site sends it once per browser session, never for bots, localhost or
// the owner's ?notrack=1 browsers); GET only reads. One IP counts at most once per 30 minutes.
async function handleVisits(request, env, ctx) {
  const now = Math.floor(Date.now() / 1000)
  if (request.method === 'POST' && !isBotRequest(request)) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    const { success } = await env.LIMITER.limit({ key: `/visits:${ip}` })
    if (success) {
      const day = new Date().toISOString().slice(0, 10)
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${ip}|${day}`))
      const hash = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
      // One statement, so two requests at the same moment can't both be counted.
      await env.DB.prepare('INSERT INTO visits (ts, ip) SELECT ?, ? WHERE NOT EXISTS (SELECT 1 FROM visits WHERE ip = ? AND ts > ?)')
        .bind(now, hash, hash, now - 1800).run()
      ctx.waitUntil(env.DB.prepare('DELETE FROM visits WHERE ts < ?').bind(now - 2 * 86400).run())
    }
  }
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM visits WHERE ts >= ?').bind(startOfDay(now, env.VISITS_TIMEZONE)).first()
  return { count: row?.n ?? 0 }
}

// Unix time of the last midnight in the given IANA time zone.
function startOfDay(now, timeZone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit' })
      .formatToParts(new Date(now * 1000))
      .map((p) => [p.type, Number(p.value)]),
  )
  return now - (parts.hour * 3600 + parts.minute * 60 + parts.second)
}

async function handleEstimate(body, env, ctx, ip, request) {
  const input = {
    type: PROJECT_TYPES.includes(body.type) ? body.type : '',
    timeline: TIMELINES.includes(body.timeline) ? body.timeline : 'Flexible',
    // Text pasted from PDFs often comes with runs of spaces and blank lines; squeeze them.
    description: String(body.description || '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*/g, '\n\n').trim().slice(0, MAX_DESCRIPTION),
    website: String(body.website || '').trim().slice(0, 200),
  }
  if (input.description.length < 40) throw new UserError('Please describe the project in a bit more detail (at least 40 characters).')

  const human = await verifyTurnstile(body.turnstileToken, ip, env, 'estimate')
  if (!human) throw new UserError('Bot check failed. Please reload the page and try again.')

  const raw = await askModel({ system: SYSTEM_PROMPT, schema: ESTIMATE_SCHEMA, prompt: userPrompt(input), mock: () => mockEstimate(input) }, env)
  const estimate = normalize(raw, Number(env.HOURLY_RATE))
  input.type = estimate.project_type
  if (!estimate.is_project) {
    throw new UserError('This doesn’t look like a web project. Tell me what you want to build, change or fix.')
  }

  const country = request.cf?.country || ''
  await deliverLead(env, ctx, request, {
    kind: 'estimate',
    summary: `${estimate.title} (${formatMoney(estimate.cost_min)}–${formatMoney(estimate.cost_max)})`,
    details: { input, estimate },
  }, {
    subject: `Quick estimate: ${estimate.title} (${formatMoney(estimate.cost_min)}–${formatMoney(estimate.cost_max)})`,
    html: leadHtml({ input, estimate, note: `Someone ran a quick estimate on iglin.dev${country ? ` from ${country}` : ''}. They have not sent their contact details yet.` }),
  }, { background: true })

  const ticket = await signTicket({ input, estimate, exp: Date.now() + TICKET_TTL_MS }, env.TICKET_SECRET)
  return { estimate, ticket }
}

async function handleSend(body, env, ctx, request) {
  const name = String(body.name || '').trim().slice(0, 100)
  const email = String(body.email || '').trim().slice(0, 200)
  const message = String(body.message || '').trim().slice(0, 1000)
  if (name.length < 2) throw new UserError('Please enter your name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new UserError('Please enter a valid email.')

  const data = await verifyTicket(String(body.ticket || ''), env.TICKET_SECRET)
  if (!data?.estimate) throw new UserError('This estimate has expired. Please run it again.')

  await deliverLead(env, ctx, request, {
    kind: 'send', name, email,
    summary: `${data.estimate.title} (${formatMoney(data.estimate.cost_min)}–${formatMoney(data.estimate.cost_max)})`,
    details: { message, input: data.input, estimate: data.estimate },
  }, {
    subject: `New project from ${name}: ${data.estimate.title}`,
    replyTo: email,
    html: leadHtml({ ...data, contact: { name, email, message }, note: `${name} sent this project from the Quick Estimate on iglin.dev. Reply to this email to answer them.` }),
  })
  return { ok: true }
}

async function handleContact(body, env, ctx, ip, request) {
  const name = String(body.name || '').trim().slice(0, 100)
  const email = String(body.email || '').trim().slice(0, 200)
  const message = String(body.message || '').trim().slice(0, 3000)
  // The popup on a service page sends the page and no name.
  const service = nicheNav.find((p) => p.slug === body.page)?.label
  if (!service && name.length < 2) throw new UserError('Please enter your name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new UserError('Please enter a valid email.')
  if (message.length < 10) throw new UserError('Please write a bit more (at least 10 characters).')

  const human = await verifyTurnstile(body.turnstileToken, ip, env, 'contact')
  if (!human) throw new UserError('Bot check failed. Please reload the page and try again.')

  await deliverLead(env, ctx, request, {
    kind: 'contact', name, email,
    summary: (service ? `${service}: ` : '') + message.replace(/\s+/g, ' ').slice(0, 140),
    details: { message, ...(service && { page: body.page }) },
  }, {
    subject: service ? `Project request via iglin.dev: ${service} from ${name || email}` : `Message from ${name} via iglin.dev`,
    replyTo: email,
    html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
<p style="color:#555">${esc(name || email)} wrote ${service ? `from the ${esc(service)} page` : 'through the contact form'} on iglin.dev. Reply to this email to answer them.</p>
<p><b>${esc(name)}</b> &lt;<a href="mailto:${esc(email)}">${esc(email)}</a>&gt;</p>
<p style="white-space:pre-wrap">${esc(message)}</p>
</div>`,
  })
  return { ok: true }
}

// POST /order  A fixed-price package from iglin.dev/services; emails Roman with the client's details.
// Requests come from the popup on the service pages: an email and an optional message.
async function handleOrder(body, env, ctx, ip, request) {
  const found = findPackage(body.service, body.package)
  if (!found) throw new UserError('Please choose a package.')
  const { service, pkg } = found
  const email = String(body.email || '').trim().slice(0, 200)
  const details = String(body.details || '').trim().slice(0, 5000)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new UserError('Please enter a valid email.')

  const human = await verifyTurnstile(body.turnstileToken, ip, env, 'order')
  if (!human) throw new UserError('Bot check failed. Please reload the page and try again.')

  await deliverLead(env, ctx, request, {
    kind: 'order', email,
    summary: `${service.title}: ${pkg.tier} · ${pkg.name} (${formatPrice(pkg.price)})`,
    details: { service: service.id, package: pkg.id, details },
  }, {
    subject: `Package order: ${pkg.name} (${formatPrice(pkg.price)}) from ${email}`,
    replyTo: email,
    html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
<p style="color:#555">${esc(email)} chose a package on iglin.dev/services/${service.page}/. Reply to this email to answer them.</p>
<h2 style="margin:0 0 4px">${esc(pkg.name)} · ${formatPrice(pkg.price)}</h2>
<p style="margin:0 0 12px;color:#555">${esc(service.title)} · ${esc(pkg.tier)} · ${pkg.days} day(s) delivery · ${pkg.revisions} revision(s)</p>
<p style="margin:0 0 12px">${esc(pkg.summary)}</p>
<p><a href="mailto:${esc(email)}">${esc(email)}</a></p>
<p style="white-space:pre-wrap;background:#f4f4f4;padding:12px;border-radius:6px">${esc(details || 'No message')}</p>
</div>`,
  })
  return { ok: true }
}

// POST /ads-plan  The Google Ads page: answers in, a fixed package and draft ad groups out.
async function handleAdsPlan(body, env, ctx, ip, request) {
  const input = adsInput(body)
  if (input.description.length < 30) throw new UserError('Please tell me a bit more about what you sell and where (at least 30 characters).')

  const human = await verifyTurnstile(body.turnstileToken, ip, env, 'ads')
  if (!human) throw new UserError('Bot check failed. Please reload the page and try again.')

  const { pkg } = findPackage(googleAds.id, pickAdsPackage(input))
  const plan = normalizeAds(await askModel({ system: ADS_PROMPT, schema: ADS_SCHEMA, prompt: adsUserPrompt(input, pkg.name), mock: mockAds, fast: true }, env), input)
  if (!plan.is_request) throw new UserError('I couldn’t tell what you want to advertise. Please describe your product or service and where you sell it.')

  const title = `${pkg.name} (${formatPrice(pkg.price)})`
  const country = request.cf?.country || ''
  await deliverLead(env, ctx, request, {
    kind: 'ads-plan',
    summary: `${plan.business}: ${title}`,
    details: { input, plan },
  }, {
    subject: `Google Ads plan via iglin.dev: ${plan.business}`,
    html: adsLeadHtml({ input, plan, esc, title, note: `Someone ran the Google Ads form on iglin.dev${country ? ` from ${country}` : ''}. They have not sent their contact details yet.` }),
  }, { background: true })

  const ticket = await signTicket({ input, plan, exp: Date.now() + TICKET_TTL_MS }, env.TICKET_SECRET)
  return { plan, ticket }
}

async function handleAdsOrder(body, env, ctx, request) {
  const found = findPackage(googleAds.id, body.package)
  if (!found) throw new UserError('Please choose a package.')
  const name = String(body.name || '').trim().slice(0, 100)
  const email = String(body.email || '').trim().slice(0, 200)
  const message = String(body.message || '').trim().slice(0, 1000)
  if (name.length < 2) throw new UserError('Please enter your name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new UserError('Please enter a valid email.')

  const data = await verifyTicket(String(body.ticket || ''), env.TICKET_SECRET)
  if (!data?.plan) throw new UserError('This plan has expired. Please run it again.')

  const { input, plan } = data
  const title = `${found.pkg.name} (${formatPrice(found.pkg.price)})`
  await deliverLead(env, ctx, request, {
    kind: 'ads-order', name, email,
    summary: `Google Ads: ${title} · ${plan.business}`,
    details: { package: found.pkg.id, message, input, plan },
  }, {
    subject: `Google Ads order via iglin.dev: ${title} from ${name}`,
    replyTo: email,
    html: adsLeadHtml({ input, plan, esc, title, contact: { name, email, message }, note: `${name} requested a Google Ads setup on iglin.dev and has not paid yet. Reply to this email to answer them.` }),
  })
  return { ok: true }
}

// ── One-time secrets ──

const SECRET_TTLS = [3600, 86400, 7 * 86400]
// 10,000 characters of any script, encrypted and base64url-encoded, fit in this.
const MAX_SECRET_DATA = 60_000

async function handleSecretCreate(body, env, ctx, ip) {
  const data = String(body.data || '')
  if (data.length < 39 || !/^[A-Za-z0-9_-]+$/.test(data)) throw new UserError('Invalid request.')
  if (data.length > MAX_SECRET_DATA) throw new UserError('This secret is too long.')
  if (!SECRET_TTLS.includes(body.ttl)) throw new UserError('Please choose how long the link should work.')

  const human = await verifyTurnstile(body.turnstileToken, ip, env, 'secret')
  if (!human) throw new UserError('Bot check failed. Please reload the page and try again.')

  const id = b64url(crypto.getRandomValues(new Uint8Array(16)))
  await env.DB.prepare('INSERT INTO secrets (id, data, expires) VALUES (?, ?, ?)')
    .bind(id, data, Math.floor(Date.now() / 1000) + body.ttl).run()
  ctx.waitUntil(deleteExpiredSecrets(env))
  return { id }
}

// One statement reads and deletes, so two people opening a link at once can't both get the secret.
async function takeSecret(body, env) {
  const row = await env.DB.prepare('DELETE FROM secrets WHERE id = ? AND expires > ? RETURNING data')
    .bind(String(body.id || ''), Math.floor(Date.now() / 1000)).first()
  return row?.data
}

const deleteExpiredSecrets = (env) =>
  env.DB.prepare('DELETE FROM secrets WHERE expires <= ?').bind(Math.floor(Date.now() / 1000)).run()

// ── Bot protection ──

// A token is valid only for the form it was issued for (action) and only on our own site (hostname).
// Cloudflare's test secrets used in local dev return dummy values, so those two checks are skipped there.
async function verifyTurnstile(token, ip, env, action) {
  if (!token) return false
  const form = new FormData()
  form.append('secret', env.TURNSTILE_SECRET)
  form.append('response', token)
  form.append('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })
  const out = await res.json()
  if (out.success !== true) return false
  if (/^[123]x0+A+$/.test(env.TURNSTILE_SECRET || '')) return true
  const hosts = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim().replace(/^https?:\/\//, ''))
  return out.action === action && hosts.includes(out.hostname)
}

// The ticket carries the estimate signed with HMAC, so /send needs no second bot check and no storage.
async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const fromB64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))

async function signTicket(data, secret) {
  const payload = b64url(new TextEncoder().encode(JSON.stringify(data)))
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), new TextEncoder().encode(payload))
  return `${payload}.${b64url(new Uint8Array(sig))}`
}

async function verifyTicket(ticket, secret) {
  const [payload, sig] = ticket.split('.')
  if (!payload || !sig) return null
  try {
    const ok = await crypto.subtle.verify('HMAC', await hmacKey(secret), fromB64url(sig), new TextEncoder().encode(payload))
    if (!ok) return null
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)))
    return data.exp > Date.now() ? data : null
  } catch {
    return null
  }
}

// ── AI ──

function userPrompt(input) {
  return [
    input.type && `Project type chosen by the client: ${input.type}`,
    `Desired timeline: ${input.timeline}`,
    input.website && `Current website: ${input.website}`,
    'Client description:',
    '"""',
    input.description,
    '"""',
  ].filter(Boolean).join('\n')
}

// req: { system, schema, prompt, mock, fast? }
async function askModel(req, env) {
  if (env.AI_PROVIDER === 'claude') return askClaude(req, env)
  if (env.AI_PROVIDER === 'mock') return req.mock()
  try {
    return await askGemini(req, env)
  } catch (err) {
    console.warn('Gemini failed, using Workers AI:', err.message.slice(0, 200))
    return askWorkersAI(req, env)
  }
}

// Fallback that runs inside Cloudflare (free daily allowance, no extra key).
async function askWorkersAI(req, env) {
  const out = await env.AI.run(env.WORKERS_AI_MODEL, {
    messages: [
      { role: 'system', content: req.system },
      { role: 'user', content: req.prompt },
    ],
    response_format: { type: 'json_schema', json_schema: req.schema },
    max_tokens: 4000,
  })
  return typeof out.response === 'string' ? JSON.parse(out.response) : out.response
}

// Free-tier Gemini models are often overloaded (503/429) or slow, so try each model in the list in turn.
// Short drafts (req.fast) start with the quick model; estimates start with the stronger one.
async function askGemini(req, env) {
  const models = (req.fast ? env.GEMINI_MODELS_FAST : env.GEMINI_MODELS).split(',').map((m) => m.trim()).filter(Boolean)
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: `${req.system}\n\nJSON schema:\n${JSON.stringify(req.schema)}` }] },
    contents: [{ role: 'user', parts: [{ text: req.prompt }] }],
    // Little thinking: visitors wait for the answer, and full thinking took over 20 seconds.
    generationConfig: { responseMimeType: 'application/json', thinkingConfig: { thinkingLevel: 'low' } },
  })
  let lastError
  for (const model of models) {
    const started = Date.now()
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        signal: AbortSignal.timeout(req.fast ? 8_000 : 15_000),
        body,
      })
      if (!res.ok) {
        lastError = new Error(`Gemini ${model} ${res.status}: ${await res.text()}`)
        if ([400, 404, 429, 500, 503].includes(res.status)) {
          console.warn(lastError.message.slice(0, 200))
          continue
        }
        throw lastError
      }
      const out = await res.json()
      const text = out.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || ''
      console.log(`Answered by ${model} in ${Date.now() - started} ms`)
      return JSON.parse(text)
    } catch (err) {
      if (err.name !== 'TimeoutError') throw err
      lastError = new Error(`Gemini ${model} timed out`)
      console.warn(lastError.message)
    }
  }
  throw lastError
}

async function askClaude(req, env) {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY })
  const response = await client.beta.messages.create({
    model: env.CLAUDE_MODEL,
    max_tokens: 8000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: req.system,
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: req.schema } },
    messages: [{ role: 'user', content: req.prompt }],
  })
  if (response.stop_reason === 'refusal') throw new UserError('This request could not be processed. Please rephrase the description.')
  const text = response.content.find((b) => b.type === 'text')?.text || ''
  return JSON.parse(text)
}

// Local development only (AI_PROVIDER=mock in .dev.vars): a fixed answer without any API key.
function mockEstimate(input) {
  return {
    is_project: true,
    project_type: input.type || 'New website',
    title: 'Mock project',
    summary: 'Mock estimate for local development. Set AI_PROVIDER to gemini or claude to get a real one.',
    complexity: 'medium',
    items: [
      { task: 'Discovery and project setup', hours_min: 4, hours_max: 6 },
      { task: 'Design in Figma', hours_min: 16, hours_max: 24 },
      { task: 'Theme and page development', hours_min: 40, hours_max: 56 },
      { task: 'QA, speed optimization and launch', hours_min: 8, hours_max: 12 },
    ],
    timeline_weeks_min: 4,
    timeline_weeks_max: 6,
    stack: ['WordPress', 'ACF', 'PHP', 'JavaScript'],
    assumptions: ['Client provides texts and photos'],
    questions: ['How many pages will the site have?'],
  }
}

// Clamp whatever the model returned and compute the price on the server.
function normalize(raw, rate) {
  const num = (v, min, max) => Math.min(max, Math.max(min, Number(v) || 0))
  const strs = (a, n) => (Array.isArray(a) ? a.map(String).filter(Boolean).slice(0, n) : [])
  const items = (Array.isArray(raw.items) ? raw.items : []).slice(0, 12).map((it) => {
    const hoursMin = Math.round(num(it.hours_min, 0.5, 400))
    return { task: String(it.task || '').slice(0, 160), hours_min: hoursMin, hours_max: Math.round(num(it.hours_max, hoursMin, 600)) }
  }).filter((it) => it.task)

  const hoursMin = items.reduce((s, it) => s + it.hours_min, 0)
  const hoursMax = items.reduce((s, it) => s + it.hours_max, 0)
  const round50 = (v) => Math.max(50, Math.round(v / 50) * 50)
  const weeksMin = Math.round(num(raw.timeline_weeks_min, 1, 52))

  return {
    is_project: raw.is_project !== false && items.length > 0,
    project_type: PROJECT_TYPES.includes(raw.project_type) ? raw.project_type : 'Other',
    title: String(raw.title || 'Your project').slice(0, 80),
    summary: String(raw.summary || '').slice(0, 600),
    complexity: ['small', 'medium', 'large'].includes(raw.complexity) ? raw.complexity : 'medium',
    items,
    hours_min: hoursMin,
    hours_max: hoursMax,
    cost_min: round50(hoursMin * rate),
    cost_max: round50(hoursMax * rate),
    rate,
    timeline_weeks_min: weeksMin,
    timeline_weeks_max: Math.round(num(raw.timeline_weeks_max, weeksMin, 60)),
    stack: strs(raw.stack, 6),
    assumptions: strs(raw.assumptions, 4),
    questions: strs(raw.questions, 3),
  }
}

// ── Email (SMTP of the roman@iglin.dev mailbox) ──

// ── Leads ──
// Subjects keep "via iglin.dev", "Quick estimate", "New project from" or "Package order": the Gmail filter
// that keeps leads out of spam matches these words.
// Every submission is saved in D1 before the email goes out, so an email that fails or lands in spam
// never loses a lead. If the email fails but the lead is saved, the visitor still gets a success reply.
async function deliverLead(env, ctx, request, lead, mail, { background = false } = {}) {
  let id = null
  try {
    const row = await env.DB.prepare(
      'INSERT INTO leads (ts, kind, name, email, summary, details, country, email_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id',
    )
      .bind(Math.floor(Date.now() / 1000), lead.kind, lead.name || null, lead.email || null, lead.summary, JSON.stringify(lead.details), request.cf?.country || null, 'pending')
      .first()
    id = row?.id ?? null
  } catch (e) {
    console.error('lead save failed', e)
  }
  const mark = (status) => (id ? env.DB.prepare('UPDATE leads SET email_status = ? WHERE id = ?').bind(status.slice(0, 300), id).run() : null)
  const send = sendMail(env, mail).then(
    (sent) => {
      // No SMTP and no saved row means the lead went nowhere: report an error instead of success.
      if (sent === false && !id) throw new Error('lead neither saved nor emailed')
      return mark(sent === false ? 'skipped: no SMTP password' : 'sent')
    },
    async (e) => {
      console.error('notify failed', e)
      await Promise.resolve(mark(`failed: ${e?.message || e}`)).catch(() => {})
      if (!id) throw e // neither saved nor emailed: let the visitor know
    },
  )
  if (background) ctx.waitUntil(send.catch(() => {}))
  else await send
}

async function sendMail(env, { subject, html, replyTo }) {
  if (!env.SMTP_PASSWORD) {
    console.log('SMTP_PASSWORD not set, email skipped:', subject)
    return false
  }
  await WorkerMailer.send(
    {
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT),
      secure: true,
      credentials: { username: env.SMTP_USER, password: env.SMTP_PASSWORD },
      authType: ['plain', 'login'],
    },
    {
      from: { name: 'Quick Estimate', email: env.SMTP_USER },
      to: env.NOTIFY_TO,
      ...(replyTo && { reply: replyTo }),
      subject,
      html,
    },
  )
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const formatMoney = (v) => `$${v.toLocaleString('en-US')}`

function leadHtml({ input, estimate: e, contact, note }) {
  const list = (arr) => (arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p>—</p>')
  const rows = e.items.map((it) => `<tr><td style="padding:4px 12px 4px 0">${esc(it.task)}</td><td style="padding:4px 0;white-space:nowrap">${it.hours_min}–${it.hours_max} h</td></tr>`).join('')
  return `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
<p style="color:#555">${esc(note)}</p>
${contact ? `<h2 style="margin:16px 0 4px">Contact</h2><p><b>${esc(contact.name)}</b> &lt;<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>&gt;</p>${contact.message ? `<p>${esc(contact.message)}</p>` : ''}` : ''}
<h2 style="margin:16px 0 4px">Request</h2>
<p><b>Type:</b> ${esc(input.type)} · <b>Timeline:</b> ${esc(input.timeline)}${input.website ? ` · <b>Site:</b> ${esc(input.website)}` : ''}</p>
<p style="white-space:pre-wrap;background:#f4f4f4;padding:12px;border-radius:6px">${esc(input.description)}</p>
<h2 style="margin:16px 0 4px">AI estimate: ${esc(e.title)}</h2>
<p><b>${formatMoney(e.cost_min)}–${formatMoney(e.cost_max)}</b> · ${e.hours_min}–${e.hours_max} h at $${e.rate}/h · ${e.timeline_weeks_min}–${e.timeline_weeks_max} weeks · ${esc(e.complexity)}</p>
<p>${esc(e.summary)}</p>
<table style="border-collapse:collapse">${rows}</table>
<h3 style="margin:16px 0 4px">Stack</h3><p>${esc(e.stack.join(', ') || '—')}</p>
<h3 style="margin:16px 0 4px">Assumptions</h3>${list(e.assumptions)}
<h3 style="margin:16px 0 4px">Open questions</h3>${list(e.questions)}
</div>`
}
