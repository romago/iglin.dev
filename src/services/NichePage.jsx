import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroArt from '../components/HeroArt'
import { CaseStudy, Lightbox } from '../portfolio/CaseStudy'
import { projects } from '../portfolio/projects'
import { track } from '../lib/analytics'
import AdsPlan from './AdsPlan'
import RequestDialog from '../components/RequestDialog'
import ContactCta from '../components/ContactCta'
import { heading } from './heading'
import { findPackage, findService, formatPrice } from './packages'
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

// All packages of a service side by side. A button opens a short request for that package.
function PackageCards({ service, onRequest }) {
  const hasRevisions = service.packages.some((p) => p.revisions)
  return (
    <div className="svc-packages np-packages">
      {service.packages.map((p) => (
        <div key={p.id} className={`svc-pkg np-pkg${p.id === 'standard' ? ' svc-pkg--active' : ''}`}>
          <span className="svc-pkg__tier">{p.tier}</span>
          <h3 className="svc-pkg__name">{heading(p.name)}</h3>
          <span className="svc-pkg__price">{money(p.price)}</span>
          <p className="svc-pkg__summary">{p.summary}</p>
          <span className="svc-pkg__terms">
            <span>⏱ Delivery in {p.days} {p.days === 1 ? 'day' : 'days'}</span>
            {hasRevisions && <span>↺ {p.revisions || 'No'} revision{p.revisions === 1 ? '' : 's'}</span>}
          </span>
          <ul className="svc-pkg__features">
            {p.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <button type="button" className="svc-pkg__select" onClick={() => onRequest(packageRequest(service, p))} aria-haspopup="dialog" aria-label={`Get started with ${p.name}`}>
            Get started →
          </button>
        </div>
      ))}
    </div>
  )
}

// Packages of a page. When it sells two services (moving a site and setting up a server), a switch shows
// one at a time; both stay in the HTML, and a link like #vps opens its service.
function Packages({ groups, onRequest }) {
  const [active, setActive] = useState(groups[0].service)

  useEffect(() => {
    if (groups.length === 1) return
    const openLinked = () => {
      const id = window.location.hash.slice(1)
      if (!groups.some((g) => g.service === id)) return
      setActive(id)
      document.getElementById('pricing').scrollIntoView()
    }
    const timer = setTimeout(openLinked)
    window.addEventListener('hashchange', openLinked)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('hashchange', openLinked)
    }
  }, [groups])

  if (groups.length === 1) {
    return <div id={active} className="np-group"><PackageCards service={findService(active)} onRequest={onRequest} /></div>
  }

  const pick = (id) => {
    setActive(id)
    track('select_service', { service: id })
  }
  // Arrow keys move between the two, as in any tab list.
  const onKeyDown = (ev) => {
    if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return
    const step = ev.key === 'ArrowRight' ? 1 : -1
    const next = groups[(groups.findIndex((g) => g.service === active) + step + groups.length) % groups.length].service
    pick(next)
    document.getElementById(`tab-${next}`).focus()
  }

  return (
    <>
      <div className="np-switch" role="tablist" aria-label="Service" onKeyDown={onKeyDown}>
        {groups.map((g) => (
          <button
            key={g.service}
            id={`tab-${g.service}`}
            type="button"
            role="tab"
            aria-selected={g.service === active}
            aria-controls={`packages-${g.service}`}
            tabIndex={g.service === active ? 0 : -1}
            className="np-switch__btn"
            onClick={() => pick(g.service)}
          >
            {g.title}
          </button>
        ))}
      </div>
      {groups.map((g) => (
        <div key={g.service} id={`packages-${g.service}`} role="tabpanel" aria-labelledby={`tab-${g.service}`} hidden={g.service !== active}>
          <PackageCards service={findService(g.service)} onRequest={onRequest} />
        </div>
      ))}
    </>
  )
}

function Offer({ page, onRequest }) {
  const { offer } = page
  if (offer.kind === 'packages') {
    return (
      <>
        <Packages groups={offer.groups} onRequest={onRequest} />
        {offer.notes.map((n) => <p key={n} className="np-fineprint">{rich(n)}</p>)}
      </>
    )
  }
  if (offer.kind === 'package') {
    const { service, pkg } = findPackage(offer.service, offer.package)
    return (
      <div className="np-offer">
        <div>
          <p className="svc-order__kicker">Fixed-price package</p>
          <h3 className="svc-order__name">{pkg.name}</h3>
          <p className="svc-order__service">{service.title} · {pkg.tier} · Delivery in {pkg.days} {pkg.days === 1 ? 'day' : 'days'}</p>
          <p className="np-offer__text">{pkg.summary}</p>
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
                <a className="est-btn est-btn--ghost" href="#case">View case study ↓</a>
              </>
            )}
          </div>
        </section>

        {/* Prices come right after the hero: that is what visitors look for first. */}
        <section id="pricing" className="np-band">
          <div className="section np-section">
            <h2 className={`section-title${page.offer.kind === 'packages' ? ' np-title--center' : ''}`}>{heading(page.headings.pricing)}</h2>
            <Offer page={page} onRequest={openRequest} />
          </div>
        </section>

        <section className="section np-section">
          <h2 className="section-title">{heading(page.headings.problems)}</h2>
          <ul className="np-problems">
            {page.problems.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        {page.compare && (
          <section className="section np-section np-section--tight">
            <h2 className="section-title">{heading(page.headings.compare)}</h2>
            <p className="np-intro">{page.compare.intro}</p>
            <ul className="np-steps np-compare">
              {page.compare.items.map((c) => (
                <li key={c.title}>
                  <h3>{heading(c.title)}</h3>
                  <p className="np-compare__fit">{c.fit}</p>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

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

        {page.adsPlan && <AdsPlan />}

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
          <ContactCta text="Didn’t find your question here?" label="Ask me →" onClick={() => openRequest(projectRequest(page))} />
        </section>

        <section className="section np-section np-section--tight">
          <h2 className="np-more__title">Related services</h2>
          <ul className="np-more">
            {others.map((p) => (
              <li key={p.slug}><a href={`/services/${p.slug}/`}>{p.service} →</a></li>
            ))}
            <li><a href="/services/">All services →</a></li>
            <li><a href="https://portfolio.iglin.dev">Full portfolio →</a></li>
          </ul>
        </section>
      </main>
      <Footer />
      <RequestDialog request={request} onClose={() => setRequest(null)} />
      <Lightbox shot={openShot} onClose={() => setOpenShot(null)} />
    </>
  )
}
