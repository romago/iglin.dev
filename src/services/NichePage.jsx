import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroArt from '../components/HeroArt'
import { CaseStudy, Lightbox } from '../portfolio/CaseStudy'
import { projects } from '../portfolio/projects'
import { track } from '../lib/analytics'
import AdsPlan from './AdsPlan'
import RequestDialog from './RequestDialog'
import { findPackage, formatPrice, googleAds } from './packages'
import { findNichePage, nichePages } from './pages'
import '../components/Hero.css'
import '../components/Estimate.css'
import '../components/Reviews.css'
import './Services.css'
import './NichePage.css'

const money = formatPrice

// What the dialog asks for: a fixed-price package (email is enough) or a project on a service page
// (a message is required, because there is no price or scope to answer about yet).
const packageRequest = (service, pkg) => ({ kind: 'package', title: pkg.name, service, pkg })
const projectRequest = (page) => ({ kind: 'project', title: page.service, slug: page.slug })

// Turns [label](url) in page copy into links.
function rich(text) {
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/)
  return parts.map((part, i) => {
    if (i % 3 === 1) return <a key={i} href={parts[i + 1]}>{part}</a>
    return i % 3 === 2 ? null : part
  })
}

// The Google Ads page: all three packages side by side. A button opens a short request for that package.
function AdsPackages({ onRequest }) {
  return (
    <>
      <div className="svc-packages np-packages">
        {googleAds.packages.map((p) => (
          <div key={p.id} className={`svc-pkg np-pkg${p.id === 'standard' ? ' svc-pkg--active' : ''}`}>
            <span className="svc-pkg__head">
              <span className="svc-pkg__tier">{p.tier}</span>
            </span>
            <h3 className="svc-pkg__name">{heading(p.name)}</h3>
            <span className="svc-pkg__price">{money(p.price)}</span>
            <p className="svc-pkg__summary">{p.summary}</p>
            <span className="svc-pkg__terms">
              <span>⏱ {p.days} days delivery</span>
              <span>↺ {p.revisions} revision{p.revisions === 1 ? '' : 's'}</span>
            </span>
            <ul className="svc-pkg__features">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button type="button" className="svc-pkg__select" onClick={() => onRequest(packageRequest(googleAds, p))} aria-haspopup="dialog" aria-label={`Get started with ${p.name}`}>
              Get started →
            </button>
          </div>
        ))}
      </div>
      <p className="np-fineprint">
        One-time setup prices. You pay Google directly for clicks, and the clock starts once I have access
        to your account and site.
        <br />
        I’m an independent freelancer, not affiliated with Google. Google Ads is a trademark of Google LLC.
      </p>
    </>
  )
}

// Keeps the last two words of a heading together, so one word is never alone on the last line.
// Pairs longer than `max` stay breakable: on a phone they would not fit the line.
function heading(text, max = 19) {
  const words = text.split(' ')
  const tail = words.slice(-2).join(' ')
  return words.length > 2 && tail.length <= max ? [...words.slice(0, -2), tail.replace(' ', '\u00a0')].join(' ') : text
}

function Offer({ page, onRequest }) {
  const { offer } = page
  if (offer.kind === 'ads') return <AdsPackages onRequest={onRequest} />
  if (offer.kind === 'package') {
    const { service, pkg } = findPackage(offer.service, offer.package)
    return (
      <div className="np-offer">
        <div>
          <p className="svc-order__kicker">Fixed-price package</p>
          <h3 className="svc-order__name">{pkg.name}</h3>
          <p className="svc-order__service">{service.title} · {pkg.tier} · {pkg.days} day{pkg.days === 1 ? '' : 's'} delivery</p>
          <p className="np-offer__text">{pkg.summary}</p>
          <a className="np-offer__alt np-offer__compare" href={`/services/?service=${service.id}`}>Compare all {service.packages.length} packages →</a>
        </div>
        <div className="np-offer__cta">
          <p className="svc-order__price">{money(pkg.price)}</p>
          <button type="button" className="est-btn" onClick={() => onRequest(packageRequest(service, pkg))} aria-haspopup="dialog">Get started →</button>
          <a className="np-offer__alt" href="/#estimate">Need something else? Get an instant AI estimate</a>
        </div>
      </div>
    )
  }
  return (
    <div className="np-offer">
      <div>
        <p className="svc-order__kicker">Pricing</p>
        <h3 className="svc-order__name">{offer.title}</h3>
        <p className="np-offer__text">{offer.text}</p>
      </div>
      <div className="np-offer__cta">
        <button type="button" className="est-btn" onClick={() => onRequest(projectRequest(page))} aria-haspopup="dialog">Tell me about your project →</button>
        <a className="np-offer__alt" href="/#estimate" onClick={() => track('np_cta', { cta: 'estimate' })}>or get an instant AI estimate</a>
      </div>
    </div>
  )
}

export default function NichePage({ slug }) {
  const page = findNichePage(slug)
  const [openShot, setOpenShot] = useState(null)
  const [request, setRequest] = useState(null)
  const project = projects.find((p) => p.id === page.caseStudy.projectId)
  const openRequest = (r) => {
    setRequest(r)
    track('open_request', { service: r.service?.id || r.slug, package: r.pkg?.id })
  }
  const related = page.related.map(findNichePage).filter(Boolean)
  const others = related.length ? related : nichePages.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      <Header home="/" />
      <main>
        <section className="svc-hero np-hero">
          <HeroArt />
          <nav className="np-crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <a href="/services/">Services</a> <span>/</span> <span aria-current="page">{page.crumb}</span>
          </nav>
          <p className="hero__greeting">&bull; {page.eyebrow}</p>
          <h1 className="svc-hero__title np-hero__title">{heading(page.h1, 16)}</h1>
          <p className="svc-hero__desc">{page.lead}</p>
          <div className="np-hero__actions">
            {page.actions ? page.actions.map((a) => (
              <a key={a.href} className={`est-btn${a.ghost ? ' est-btn--ghost' : ''}`} href={a.href}>{a.label}</a>
            )) : (
              <>
                <a className="est-btn" href="#pricing">See pricing</a>
                <a className="est-btn est-btn--ghost" href="#case">See the real project ↓</a>
              </>
            )}
          </div>
        </section>

        {page.offer.kind === 'ads' && <AdsPlan />}

        <section className="section np-section">
          <h2 className="section-title">{heading(page.headings.problems)}</h2>
          <ul className="np-problems">
            {page.problems.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <section className="np-band">
          <div className="section np-section">
            <h2 className="section-title">{heading(page.headings.steps)}</h2>
            <ol className="np-steps">
              {page.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="np-steps__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{heading(s.title)}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="case" className="section np-section">
          <h2 className="section-title">{heading(page.headings.case)}</h2>
          <p className="np-intro">{page.caseStudy.intro}</p>
          {/* Projects that are not in the portfolio show a short list of facts and a link instead. */}
          {page.caseStudy.points && (
            <ul className="np-case-points">
              {page.caseStudy.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          )}
          {page.caseStudy.link && (
            <a className="np-case-link" href={page.caseStudy.link.url} target="_blank" rel="noopener noreferrer">
              {page.caseStudy.link.label} ↗
            </a>
          )}
          {project && <CaseStudy project={project} index={0} onOpen={setOpenShot} />}
        </section>

        {page.review && (
          <section className="section np-section np-section--tight">
            <figure className="rev__card rev__card--featured">
              {/* LinkedIn recommendations have no rating, so no stars for them. */}
              {page.review.source.label !== 'LinkedIn' && (
                <span className="rev__stars" aria-label="Rated 5.0 out of 5">★★★★★</span>
              )}
              <blockquote className="rev__quote"><p>{page.review.text}</p></blockquote>
              <figcaption className="rev__meta">
                <span className="rev__author">
                  <strong>{page.review.author}</strong>
                  <span>{page.review.role}</span>
                </span>
                <a className="rev__source" href={page.review.source.url} target="_blank" rel="noopener noreferrer">
                  {page.review.source.label}
                </a>
              </figcaption>
            </figure>
          </section>
        )}

        <section id="pricing" className="np-band">
          <div className="section np-section">
            <h2 className="section-title">{heading(page.headings.pricing)}</h2>
            <Offer page={page} onRequest={openRequest} />
          </div>
        </section>

        <section className="section np-section">
          <h2 className="section-title">{heading(page.headings.faq)}</h2>
          <div className="np-faq">
            {page.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{rich(f.a)}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section np-section np-section--tight">
          <h2 className="np-more__title">Related services</h2>
          <ul className="np-more">
            {others.map((p) => (
              <li key={p.slug}><a href={`/services/${p.slug}/`}>{p.service} →</a></li>
            ))}
            <li><a href="/services/">All fixed-price packages →</a></li>
            <li><a href="https://portfolio.iglin.dev">Full portfolio →</a></li>
          </ul>
        </section>
      </main>
      <Footer home="/" />
      <RequestDialog request={request} onClose={() => setRequest(null)} />
      <Lightbox shot={openShot} onClose={() => setOpenShot(null)} />
    </>
  )
}
