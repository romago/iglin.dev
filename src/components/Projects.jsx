import { projects } from '../portfolio/projects'
import signifydDesktop from './shots/signifyd-desktop.webp'
import signifydPhone from './shots/signifyd-phone.webp'
import peopleMoversDesktop from './shots/people-movers-desktop.webp'
import peopleMoversPhone from './shots/people-movers-phone.webp'
import araksDesktop from './shots/araks-desktop.webp'
import araksPhone from './shots/araks-phone.webp'
import './Projects.css'

const PORTFOLIO = 'https://portfolio.iglin.dev'

// The strongest case studies from portfolio.iglin.dev, as short cards; the id is the anchor of the case there.
// Shots are small top crops of src/portfolio/shots. Labels are shorter than in the portfolio, in the order of its metrics.
const cards = [
  {
    id: 'signifyd',
    desktop: signifydDesktop,
    phone: signifydPhone,
    labels: ['Lighthouse performance score', 'of continuous engagement'],
  },
  {
    id: 'people-movers',
    desktop: peopleMoversDesktop,
    phone: peopleMoversPhone,
    labels: ['Lighthouse mobile performance, ad landing page', 'landing page weight'],
  },
  {
    id: 'araks',
    desktop: araksDesktop,
    phone: araksPhone,
    labels: ['homepage mobile PageSpeed score', 'homepage main content on a phone'],
  },
].map((card) => ({ ...card, project: projects.find((p) => p.id === card.id) }))

function WorkCard({ id, desktop, phone, labels, project }) {
  return (
    <a className="work-card" href={`${PORTFOLIO}/#${id}`} target="_blank" rel="noopener noreferrer">
      <div className="work-card__visual" aria-hidden="true">
        <div className="work-card__devices">
          <div className="work-card__monitor">
            <img src={desktop} alt="" width="756" height="510" loading="lazy" />
          </div>
          <div className="work-card__phone">
            <img src={phone} alt="" width="240" height="504" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="work-card__text">
        <h3>{project.title}</h3>
        <p>{project.tagline}</p>
      </div>
      <ul className="work-card__metrics">
        {labels.map((label, i) => (
          <li key={label}>
            <strong>{project.metrics[i].value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="section">
        <h2 className="section-title">Selected Work</h2>

        <div className="work-cards">
          {cards.map((card) => <WorkCard key={card.id} {...card} />)}
        </div>

        <div className="projects__more">
          <p>
            {projects.length - cards.length} more case studies with screenshots and results.
          </p>
          <a href={PORTFOLIO} className="projects__more-btn" target="_blank" rel="noopener noreferrer">
            View full portfolio ↗
          </a>
        </div>
      </div>
    </section>
  )
}
