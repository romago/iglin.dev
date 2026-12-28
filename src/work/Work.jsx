import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroArt from '../components/HeroArt'
import ClosingCta from '../services/ClosingCta'
import { track } from '../lib/analytics'
import { workGraph, toJsonLd } from '../seo/schema'
import { projects } from '../portfolio/projects'
import { Lightbox } from '../portfolio/CaseStudy'
import CaseStudies, { useCaseStudyTracking } from '../portfolio/CaseStudies'
import '../components/Hero.css'
import '../components/Estimate.css'
import '../portfolio/Portfolio.css'
import { caseArticles, caseServices } from './caseServices'
import './Work.css'

const skills = [
  'WordPress', 'Drupal', 'React', 'PHP', 'JavaScript', 'Node.js', 'Custom CRMs', 'ACF', 'Elementor',
  'MySQL / MariaDB', 'REST & SOAP APIs', 'Core Web Vitals', 'Technical SEO', 'GA4 / GTM',
  'Linux / Nginx', 'DigitalOcean', 'WP Engine', 'WP-CLI',
]

// The case studies on the main site, with its header, footer and a way to get in touch.
// portfolio.iglin.dev shows the same work without links, for Upwork.
export default function Work() {
  const [openShot, setOpenShot] = useState(null)
  const yearsExperience = Math.max(0, new Date().getFullYear() - 2010)
  useCaseStudyTracking()

  // Home page cards link to /work/#<case>. Jump there once the page is laid out,
  // since the browser's own jump can land early while images above still load.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id && document.getElementById(id)
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
  }, [])

  const openScreenshot = (shot) => {
    setOpenShot(shot)
    track('open_screenshot', { screenshot: shot.alt })
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(workGraph(projects, (src) => new URL(src, 'https://iglin.dev/').href)) }}
      />
      <Header home="/" />
      <main>
        <section className="pf-hero work-hero">
          <HeroArt />
          <p className="hero__greeting">Roman Iglin &middot; Case studies</p>
          <h1 className="pf-hero__title">
            Websites, web apps and CRMs <span>I&rsquo;ve built and made fast.</span>
          </h1>
          <p className="pf-hero__desc">
            Every project here is my own work for real clients: WordPress and Drupal sites, React web
            apps and custom CRMs, plus redesigns, integrations, and speed and SEO work with measured
            results. From Signifyd&rsquo;s corporate site to the ordering platform and CRM of a
            wholesale food distributor.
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

        <CaseStudies onOpen={openScreenshot} services={caseServices} articles={caseArticles} />

        <ClosingCta
          text="Tell me what you need built, fixed or moved. You get a ballpark price and timeline in about 20 seconds, and a reply from me within one business day."
          label="Get an estimate"
          href="/#estimate"
        />
      </main>
      <Footer />

      <Lightbox shot={openShot} onClose={() => setOpenShot(null)} />
    </>
  )
}
