import { Fragment, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { track } from '../lib/analytics'
import { Lightbox } from '../portfolio/CaseStudy'
import { nextCases } from './cases'
import { Browser, Card, Cta, Phone, Quote, Tags, Value } from './parts'
import { useTouchScroll } from './useTouchScroll'
import './Work.css'

// "Visit araks.org" for the live site, or the case's own links (a demo, two sites).
const linksOf = ({ project }) =>
  project.links || (project.url ? [{ label: `Visit ${new URL(project.url).hostname.replace(/^www\./, '')}`, url: project.url }] : [])

// One project at /work/<id>/.
export default function ProjectPage({ item }) {
  const [openShot, setOpenShot] = useState(null)
  const { project, page } = item
  const { browser, phone } = project.visual
  const links = linksOf(item)
  const facts = { ...page.facts, Period: page.facts.Period || project.period }
  const did = page.did.map((d, i) => (Array.isArray(d) ? d : [d, project.bullets[i]]))
  useTouchScroll(item.id)

  const open = (shot) => {
    setOpenShot(shot)
    track('open_screenshot', { screenshot: shot.alt })
  }

  return (
    <div className="wk">
      <Header home="/" />
      <main>
        <article>
          <header className="wk-wrap wk-intro">
            <nav className="wk-crumbs" aria-label="Breadcrumb">
              <a href="/work/">Projects</a> <span aria-hidden="true">/</span> <span aria-current="page">{item.title}</span>
            </nav>
            <div className="wk-intro__grid">
              <div>
                <h1><b>{page.h1[0]}</b> <span>{page.h1[1]}</span></h1>
                <p className="wk-lead">{page.lead}</p>
                {links.length > 0 && (
                  <p className="wk-visit">
                    {links.map((l) => (
                      <Fragment key={l.url}>
                        <a href={l.url} target="_blank" rel="nofollow noopener noreferrer">{l.label} <span aria-hidden="true">↗</span></a>{' '}
                      </Fragment>
                    ))}
                  </p>
                )}
              </div>
              <dl className="wk-info">
                {['Client', 'My role', 'Period', 'Built with'].map((k) => (
                  <div key={k}><dt>{k}</dt><dd>{facts[k]}</dd></div>
                ))}
              </dl>
            </div>
            <div className="wk-pair">
              <figure>
                <Browser shot={browser} onOpen={open} />
                {page.captions && <figcaption>{page.captions[0]}</figcaption>}
              </figure>
              <figure>
                <Phone shot={phone} onOpen={open} />
                {page.captions && <figcaption>{page.captions[1]}</figcaption>}
              </figure>
            </div>
          </header>

          {project.metrics.length > 0 && (
            <section className="wk-band" aria-label="Results">
              <ul className="wk-wrap wk-metrics wk-metrics--band">
                {project.metrics.map((m) => <li key={m.label}><strong><Value>{m.value}</Value></strong> <span>{m.label}</span></li>)}
              </ul>
            </section>
          )}

          <section className="wk-section">
            <div className="wk-wrap wk-did">
              <div>
                <h2 className="wk-title">What I did</h2>
                {page.about && <p>{page.about}</p>}
                <h3>Technology</h3>
                <Tags items={project.stack} />
              </div>
              <ul>
                {did.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
              </ul>
            </div>
          </section>

          {project.gallery && (
            <section className="wk-section wk-section--alt">
              <div className="wk-wrap">
                <h2 className="wk-title">{page.galleryTitle}</h2>
                <p className="wk-note">{page.galleryNote}</p>
                <div className="wk-gallery">
                  {project.gallery.map((shot) => (
                    <figure key={shot.src}>
                      <button type="button" onClick={() => open(shot)} aria-label={`Open screenshot: ${shot.alt}`}>
                        <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
                      </button>
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )}

          {(item.quote || item.services) && (
            <section className={`wk-section wk-after${project.gallery ? '' : ' wk-after--joined'}`}>
              <div className="wk-wrap">
                {item.quote && <Quote quote={item.quote} className="wk-quote--large" />}
                <div className="wk-links">
                  {item.articles?.map((a) => (
                    <div key={a.href}>
                      <p>Read how it was done</p>
                      <h2><a href={a.href}>{a.label}</a></h2>
                      <a className="wk-more" href={a.href} tabIndex={-1} aria-hidden="true">Read the article</a>
                    </div>
                  ))}
                  {item.services && (
                    <div>
                      <h2>Need something similar?</h2>
                      <ul className="wk-tags wk-tags--links">
                        {item.services.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </article>

        <section className="wk-section wk-section--alt">
          <div className="wk-wrap">
            <header className="wk-row-head">
              <h2 className="wk-title">More projects</h2>
              <a className="wk-more" href="/work/">All projects</a>
            </header>
            <div className="wk-grid">
              {nextCases(item.id).map((c) => <Card key={c.id} item={c} span={6} />)}
            </div>
          </div>
        </section>

        <Cta title={page.cta} />
      </main>
      <Footer />
      <Lightbox shot={openShot} onClose={() => setOpenShot(null)} />
    </div>
  )
}
