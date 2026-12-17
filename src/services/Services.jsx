import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroArt from '../components/HeroArt'
import { heading } from './heading'
import { formatPrice, services } from './packages'
import { findNichePage, nichePages } from './pages'
import '../components/Hero.css'
import './Services.css'

// Pages with fixed-price packages, in the order of packages.js. One page can sell two services
// (moving a site and setting up a server).
const fixed = [...new Set(services.map((s) => s.page))].map((slug) => ({
  page: findNichePage(slug),
  services: services.filter((s) => s.page === slug),
}))
const custom = nichePages.filter((p) => !p.draft && !fixed.some((f) => f.page === p))

// The card's price list: every package, or the starting price of each service when there are two.
const prices = (list) => (list.length === 1
  ? list[0].packages.map((p) => ({ name: p.name, price: formatPrice(p.price) }))
  : list.map((s) => ({ name: s.short, price: `from ${formatPrice(s.packages[0].price)}` })))

export default function Services() {
  return (
    <>
      <Header home="/" />
      <main>
        <section className="svc-hero">
          <HeroArt />
          <nav className="svc-crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <span aria-current="page">Services</span>
          </nav>
          <p className="hero__greeting">&bull; Services and prices</p>
          <h1 className="svc-hero__title">
            WordPress services <span>{heading('and web development')}</span>
          </h1>
          <p className="svc-hero__desc">
            You’ll find fixed prices and delivery times for my most common services below. Everything else gets a quote once I know
            what you need. Pick a service to see how it works and a project I’ve completed.
          </p>
        </section>

        <section className="section svc">
          <h2 className="section-title">Fixed-price services</h2>
          <ul className="svc-cards">
            {fixed.map(({ page, services: list }) => (
              <li key={page.slug}>
                <a className="svc-card" href={`/services/${page.slug}/`}>
                  <h3 className="svc-card__title">{heading(page.service)}</h3>
                  <p className="svc-card__text">{list[0].pitch}</p>
                  <ul className="svc-card__prices">
                    {prices(list).map((p) => (
                      <li key={p.name}><span>{p.name}</span> <strong>{p.price}</strong></li>
                    ))}
                  </ul>
                  <span className="svc-card__more">See packages →</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="section svc">
          <h2 className="section-title">{heading('Custom web development')}</h2>
          <ul className="svc-cards svc-cards--small">
            {custom.map((p) => (
              <li key={p.slug}>
                <a className="svc-card" href={`/services/${p.slug}/`}>
                  <h3 className="svc-card__title">{heading(p.service)}</h3>
                  <p className="svc-card__text">{p.metaDescription}</p>
                </a>
              </li>
            ))}
          </ul>

          <p className="svc-other">
            Need something that’s not on the list? <a href="/#estimate">Get a quick AI estimate</a> or{' '}
            <a href="#contact">send me a message</a>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
