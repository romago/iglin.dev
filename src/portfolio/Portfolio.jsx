import Showcase from '../work/Showcase'
import { showcase } from '../work/projectList'
import './Portfolio.css'

const skills = [
  'WordPress', 'Elementor', 'Beaver Builder', 'ACF', 'Drupal', 'PHP', 'JavaScript', 'React', 'Chart.js',
  'HTML / CSS / Sass', 'MySQL / MariaDB', 'REST & SOAP APIs', 'Core Web Vitals', 'Technical SEO',
  'GA4 / GTM', 'Linux / Nginx', 'DigitalOcean', 'WP Engine', 'WP-CLI', 'Puppeteer',
]

// A project here has no page of its own: it leads to the live site, in a new tab. GitHub is left out, since the profile
// there links to iglin.dev.
const items = showcase.map((c) => {
  const { url, links = [] } = c.project
  const live = links.filter((l) => !l.url.startsWith('https://github.com/'))
    .map((l) => ({ href: l.url, more: l.label, title: c.title, external: true }))
  return {
    ...c,
    external: true,
    href: url || live[0]?.href,
    more: live.length === 1 ? live[0].more : 'Visit site',
    links: live.length > 1 ? live : undefined,
  }
})

// portfolio.iglin.dev, shared on Upwork: the same list as iglin.dev/work/ with no header, contacts or links to the site.
export default function Portfolio() {
  return (
    <div className="wk pf">
      <main id="top">
        <Showcase
          items={items}
          skills={skills}
          intro={(
            <>
              <p className="hero__greeting">Roman Iglin &middot; Portfolio</p>
              <h1><b>Websites I’ve built, redesigned</b> <span>and made fast.</span></h1>
              <p className="wk-lead">
                WordPress and Drupal development for real clients, integrations and technical SEO, plus a full-stack app of my own.
                Every project on this page is my own work.
              </p>
            </>
          )}
        />
      </main>

      {/* Its own plain footer: the site's has contacts and links. */}
      <footer className="pf-footer">
        <div className="wk-wrap">
          <p>© {new Date().getFullYear()} Roman Iglin</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}
