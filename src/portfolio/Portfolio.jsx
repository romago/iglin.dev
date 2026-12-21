import { useState, useEffect } from 'react'
import HeroArt from '../components/HeroArt'
import { track } from '../lib/analytics'
import { portfolioGraph, toJsonLd } from '../seo/schema'
import { projects, earlier } from './projects'
import { CaseStudy, Lightbox } from './CaseStudy'
import '../components/Hero.css'
import './Portfolio.css'

const skills = [
  'WordPress', 'Elementor', 'Beaver Builder', 'ACF', 'Drupal', 'PHP', 'JavaScript', 'React', 'Chart.js',
  'HTML / CSS / Sass', 'MySQL / MariaDB', 'REST & SOAP APIs', 'Core Web Vitals', 'Technical SEO',
  'GA4 / GTM', 'Linux / Nginx', 'DigitalOcean', 'WP Engine', 'WP-CLI', 'Puppeteer',
]

export default function Portfolio() {
  const [openShot, setOpenShot] = useState(null)
  const yearsExperience = Math.max(0, new Date().getFullYear() - 2010)

  // Which case studies a visitor actually scrolled to, once per page view.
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

  const openScreenshot = (shot) => {
    setOpenShot(shot)
    track('open_screenshot', { screenshot: shot.alt })
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(portfolioGraph(projects, (src) => new URL(src, 'https://portfolio.iglin.dev/').href)) }}
      />
      <main id="top">
        <section className="pf-hero">
          <HeroArt />
          <p className="hero__greeting">Roman Iglin &middot; Portfolio</p>
          <h1 className="pf-hero__title">
            Websites I&rsquo;ve built, redesigned <span>and made fast.</span>
          </h1>
          <p className="pf-hero__desc">
            Hi, I&rsquo;m Roman, a web developer with {yearsExperience}+ years of experience. Every project
            on this page is my own work: WordPress and Drupal development for real clients, redesigns,
            integrations, performance and technical SEO with measured results, plus a full-stack app of my own.
          </p>
          <ul className="pf-hero__stats">
            <li><strong>{yearsExperience}+</strong><span>years in web development</span></li>
            <li><strong>33 → 98</strong><span>biggest Lighthouse mobile gain</span></li>
            <li><strong>{projects.length}</strong><span>case studies below</span></li>
          </ul>
          <ul className="pf-tags pf-hero__skills" aria-label="Skills">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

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
              <CaseStudy key={p.id} project={p} index={i} onOpen={openScreenshot} showGallery />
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
                    <h3>{e.title}</h3>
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
      </main>

      {/* No links on the portfolio: it has its own plain footer, not the site's. */}
      <footer className="pf-footer">
        <p>© {new Date().getFullYear()} Roman Iglin</p>
        {/* Same-page anchor only: the case studies run long and the portfolio has no header nav. */}
        <a className="pf-footer__top" href="#top">Back to top ↑</a>
      </footer>

      <Lightbox shot={openShot} onClose={() => setOpenShot(null)} />
    </>
  )
}
