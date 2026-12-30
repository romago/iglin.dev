import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroArt from '../components/HeroArt'
import ServiceArt from './ServiceArt'
import SpeedGauges from './SpeedGauges'
import ClosingCta from './ClosingCta'
import { heading } from './heading'
import { formatPrice, services } from './packages'
import '../components/Hero.css'
import './Services.css'

const packagesOf = (id) => services.find((s) => s.id === id).packages
const from = (id) => `from ${formatPrice(packagesOf(id)[0].price)}`
const speedLabels = ['Speed audit', 'One key page', 'Whole site']

const groups = [
  {
    title: 'Websites',
    art: 'websites',
    items: [
      ['law-firm-website-developer', 'Law firm websites', 'Custom themes with a page for each practice area.'],
      ['multilingual-wordpress-sites', 'Multilingual WordPress', 'Spanish, Portuguese and French versions of your site.'],
      ['wordpress-job-board-developer', 'Job board websites', 'Paid job posts, search and an employer dashboard.'],
      ['white-label-wordpress-developer', 'White-label WordPress', 'Your designs, built under your agency’s brand.'],
    ],
  },
  {
    title: 'Integrations and custom tools',
    art: 'integrations',
    items: [
      ['quickbooks-website-integration', 'QuickBooks integration', 'Products, prices, inventory and orders sync with your site or WooCommerce store.'],
      ['greenhouse-wordpress-integration', 'Greenhouse job board', 'Open jobs on your own careers page, always up to date.'],
      ['b2b-wholesale-ordering-portal', 'B2B ordering portal', 'Each store sees its own prices and orders online.'],
      ['custom-crm-development', 'Custom CRM', 'Customers, leads, orders and reports in one system.'],
      ['ai-automation', 'AI automation and integration', 'Product descriptions, translation and custom chatbots.'],
    ],
  },
  {
    title: 'Upgrades, migrations and support',
    art: 'upgrades',
    items: [
      ['drupal-7-migration', 'Drupal migration', 'Drupal 7 to Drupal 11 with content, users and URLs intact.'],
      ['drupal-10-to-11-upgrade', 'Drupal 10 to 11 upgrade', 'Modules, custom code and PHP, all tested on a copy.'],
      ['drupal-support-maintenance', 'Drupal support and maintenance', 'Security updates, bug fixes and small changes every month.'],
      ['wpbakery-to-beaver-builder-migration', 'WPBakery migration', 'Pages rebuilt in Gutenberg, Elementor or Beaver Builder.'],
      ['legacy-php-upgrade', 'PHP 8 upgrade', 'From PHP 5 or 7, with backups and a rollback plan.'],
    ],
  },
]

export default function Services() {
  return (
    <>
      <Header home="/" />
      <main>
        <section className="svc-hero">
          <HeroArt />
          <p className="hero__greeting">&bull; Services and prices</p>
          <h1 className="svc-hero__title">
            WordPress services <span>{heading('and web development')}</span>
          </h1>
          <p className="svc-hero__desc">
            I build and improve websites, online stores and custom web apps. The most common jobs have a fixed price and delivery
            time below. For anything else, from a Shopify integration to a CRM for your sales team, you’ll get a quote once I know
            what you need.
          </p>
        </section>

        <section className="svc-fixed">
          <div className="svc-wrap">
            <h2 className="svc-title">Fixed-price services</h2>
            <div className="svc-grid">
              <a className="svc-card svc-card--speed" href="/services/landing-page-speed-optimization/">
                <h3>{heading('WordPress speed optimization')}</h3>
                <p>I find what’s actually slowing your site down and fix it at the source, without breaking your forms or tracking.</p>
                <SpeedGauges />
                <p className="svc-card__note">Lighthouse mobile score of a moving company’s ad landing page</p>
                <ul className="svc-card__prices">
                  {packagesOf('speed').map((p, i) => (
                    <li key={p.name}><strong>{formatPrice(p.price)}</strong> {speedLabels[i]}</li>
                  ))}
                </ul>
              </a>
              <a className="svc-card svc-card--figma" href="/services/figma-to-wordpress/">
                <div>
                  <h3>{heading('Figma to WordPress')}</h3>
                  <p>A fast site that matches your design and is easy to edit.</p>
                  <strong className="svc-card__price">{from('figma-wordpress')}</strong>
                </div>
                <ServiceArt name="figma" />
              </a>
              <a className="svc-card svc-card--small" href="/services/wordpress-migration-service/">
                <h3>Migration, <br />hosting and VPS</h3>
                <ServiceArt name="servers" />
                <strong className="svc-card__price">{from('migration')}</strong>
                <p className="svc-card__note">Your own server {from('vps')}</p>
              </a>
              <a className="svc-card svc-card--small" href="/services/google-ads-setup/">
                <h3>Google Ads setup</h3>
                <div className="svc-ad" aria-hidden="true">
                  <b>Sponsored</b>{' '}
                  <span>Your ad, in the right search</span>{' '}
                  <small>Calls, forms and orders tracked from day one.</small>
                </div>
                <strong className="svc-card__price">{from('google-ads')}</strong>
                <p className="svc-card__note">One-time fee, no contract</p>
              </a>
            </div>
          </div>
        </section>

        <section className="svc-custom svc-wrap">
          <h2 className="svc-title">{heading('Custom web development')}</h2>
          {groups.map(({ title, art, items }) => (
            <div className="svc-row" key={art}>
              <ServiceArt name={art} />
              <div>
                <h3 className="svc-row__title">{title}</h3>
                <ul className="svc-links">
                  {items.map(([slug, name, text]) => (
                    <li key={slug}>
                      <a href={`/services/${slug}/`}>
                        <span>
                          <strong>{name}</strong>{' '}
                          {text}
                        </span>{' '}
                        <i aria-hidden="true">→</i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <ClosingCta
          text="Tell me what you need built, fixed or moved. You get a ballpark price and timeline in about 20 seconds, and a reply from me within one business day."
          label="Get an estimate"
          href="/#estimate"
        />
      </main>
      <Footer />
    </>
  )
}
