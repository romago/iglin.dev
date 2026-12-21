import { useState } from 'react'
import HeroArt from '../components/HeroArt'
import { track } from '../lib/analytics'
import { portfolioGraph, toJsonLd } from '../seo/schema'
import { projects } from './projects'
import { Lightbox } from './CaseStudy'
import CaseStudies, { useCaseStudyTracking } from './CaseStudies'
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

  useCaseStudyTracking()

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

        <CaseStudies onOpen={openScreenshot} />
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
