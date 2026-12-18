import HeroArt from './HeroArt'
import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <HeroArt />
      <div className="hero__inner">
        <p className="hero__greeting">Based in the USA · Working nationwide</p>
        <h1>
          <span className="hero__name">Roman Iglin</span>
          <span className="hero__title">Full Stack Developer</span>
        </h1>
        <p className="hero__desc">
          I build and rebuild custom WordPress and Drupal websites and React web apps for companies
          that can’t afford a slow or broken one. Signifyd has trusted me with its corporate site
          since 2021, and my other clients include a law firm, a wholesaler and a logistics company.
          Design, code, integrations and servers: one senior freelance developer handles it all.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="hero__btn hero__btn--primary">
            View my work
          </a>
          <a href="#estimate" className="hero__btn hero__btn--outline">
            Get an estimate ✦
          </a>
        </div>
      </div>

      <div className="hero__scroll-indicator" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
