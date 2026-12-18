import { useState } from 'react'
import { projects } from '../portfolio/projects'
import { CaseStudy, Lightbox } from '../portfolio/CaseStudy'
import './Projects.css'

// The strongest case studies from portfolio.iglin.dev; the rest live there.
const featuredIds = ['signifyd', 'people-movers', 'araks']
const featured = featuredIds.map((id) => projects.find((p) => p.id === id))

// Service pages that come from each project. Only the main site shows them; the portfolio has no links to it.
const projectServices = {
  signifyd: [
    { slug: 'greenhouse-wordpress-integration', label: 'Greenhouse integration' },
    { slug: 'multilingual-wordpress-sites', label: 'Multilingual WordPress' },
  ],
  'people-movers': [
    { slug: 'landing-page-speed-optimization', label: 'WordPress speed optimization' },
    { slug: 'google-ads-setup', label: 'Google Ads setup' },
  ],
  araks: [
    { slug: 'quickbooks-website-integration', label: 'QuickBooks Desktop integration' },
    { slug: 'b2b-wholesale-ordering-portal', label: 'B2B ordering portal' },
    { slug: 'custom-crm-development', label: 'Custom CRM' },
    { slug: 'drupal-7-migration', label: 'Drupal 7 to 11 migration' },
    { slug: 'legacy-php-upgrade', label: 'PHP 8 upgrade' },
  ],
}

export default function Projects() {
  const [openShot, setOpenShot] = useState(null)

  return (
    <section id="projects">
      <div className="section">
        <h2 className="section-title">Selected Work</h2>

        <div className="pf-projects">
          {featured.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} onOpen={setOpenShot} services={projectServices[p.id]} />
          ))}
        </div>

        <div className="projects__more">
          <p>
            {projects.length - featured.length} more case studies with screenshots and results.
          </p>
          <a href="https://portfolio.iglin.dev" className="projects__more-btn" target="_blank" rel="noopener noreferrer">
            View full portfolio ↗
          </a>
        </div>
      </div>

      <Lightbox shot={openShot} onClose={() => setOpenShot(null)} />
    </section>
  )
}
