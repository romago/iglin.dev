// The case studies and earlier work, shared by portfolio.iglin.dev and iglin.dev/work/.
import { useEffect } from 'react'
import { track } from '../lib/analytics'
import { projects, earlier } from './projects'
import { CaseStudy } from './CaseStudy'
import { heading } from '../services/heading'

// Which case studies a visitor actually scrolled to, once per page view.
export function useCaseStudyTracking() {
  useEffect(() => {
    const seen = new Set()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting || seen.has(target.id)) return
        seen.add(target.id)
        track('view_case_study', { case_study: target.id })
      })
    }, { threshold: 0.4 })
    document.querySelectorAll('.pf-project').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// `services` and `articles` map a case id to links on the main site; the portfolio leaves them out.
export default function CaseStudies({ onOpen, services = {}, articles = {} }) {
  return (
    <>
      <section id="work" className="section pf-work">
        <h2 className="section-title">Case Studies</h2>
        <nav className="pf-toc" aria-label="Projects">
          {projects.map((p, i) => (
            <a key={p.id} href={`#${p.id}`}>
              <span>{String(i + 1).padStart(2, '0')}</span> {p.title}
            </a>
          ))}
        </nav>
        <div className="pf-projects">
          {projects.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} onOpen={onOpen} services={services[p.id]} articles={articles[p.id]} showGallery />
          ))}
        </div>
      </section>

      <section id="earlier" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section">
          <h2 className="section-title">Earlier Work</h2>
          <div className="pf-earlier">
            {earlier.map((e) => (
              <article key={e.title} className="pf-earlier__card">
                <div className="pf-earlier__head">
                  <h3>{heading(e.title)}</h3>
                  <span>{e.period}</span>
                </div>
                <p className="pf-earlier__role">{e.role}</p>
                <p className="pf-earlier__text">{e.text}</p>
                <ul className="pf-tags">
                  {e.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
