import { useEffect, useState } from 'react'
import HeroArt from '../components/HeroArt'
import SpeedGauges from '../services/SpeedGauges'
import { earlier } from '../portfolio/projects'
import { Browser, Card, More, Phone, Quote, Tags, Value } from './parts'
import { linkOf } from './linkOf'
import { useCaseStudyTracking } from './useCaseStudyTracking'
import { useTouchScroll } from './useTouchScroll'
import '../components/Hero.css'
import './Work.css'

const filters = [
  { id: 'all', label: 'All projects' },
  { id: 'wordpress', label: 'WordPress sites' },
  { id: 'apps', label: 'Web apps and CRMs' },
]

function Head({ item }) {
  return (
    <>
      <p className="wk-eyebrow">{item.eyebrow}</p>
      <h2 className="wk-title"><a {...linkOf(item)}>{item.title}</a></h2>
      <p className="wk-feature__short">{item.short}</p>
    </>
  )
}

function Devices({ item }) {
  const { browser, phone } = item.project.visual
  return (
    <div className="wk-devices">
      <Browser shot={browser} {...linkOf(item)} />
      <Phone shot={phone} {...linkOf(item)} />
    </div>
  )
}

function Signifyd({ item }) {
  const [score, years] = item.project.metrics
  return (
    <>
      <div className="wk-feature">
        <div className="wk-feature__text">
          <Head item={item} />
          <p className="wk-big"><strong><Value>{score.value}</Value></strong> <span>{score.label}</span></p>
          <p className="wk-line"><strong>{years.value}</strong> <span>of continuous work since April 2021</span></p>
          <More item={item} />
        </div>
        <Devices item={item} />
      </div>
      <Quote quote={item.quote} />
    </>
  )
}

function Araks({ item }) {
  const [score, lcp, orders, items] = item.project.metrics
  return (
    <>
      <div className="wk-showpiece">
        <header className="wk-row-head">
          <div><Head item={item} /></div>
          <More item={item} />
        </header>
        <div className="wk-pair">
          <Browser shot={item.project.visual.browser} {...linkOf(item)} />
          <Phone shot={item.project.visual.phone} {...linkOf(item)} />
        </div>
      </div>
      <ul className="wk-metrics">
        <li><strong>{orders.value}</strong> <span>orders moved from Drupal 7 to Drupal 11</span></li>
        <li><strong>{items.value}</strong> <span>items synced hourly from QuickBooks</span></li>
        <li><strong><Value>{lcp.value}</Value></strong> <span>main content on a phone, homepage</span></li>
        <li><strong><Value>{score.value}</Value></strong> <span>homepage mobile PageSpeed score</span></li>
      </ul>
      <Quote quote={item.quote} className="wk-quote--box" />
    </>
  )
}

function PeopleMovers({ item }) {
  const [, weight, accessibility] = item.project.metrics
  return (
    <div className="wk-feature wk-feature--flip">
      <div className="wk-feature__text">
        <Head item={item} />
        <div className="wk-gauges">
          <SpeedGauges beforeColor="#ff6b35" />
          <p>Lighthouse mobile score, ad landing page</p>
        </div>
        <p className="wk-line"><strong><Value>{weight.value}</Value></strong> <span>landing page weight</span></p>
        <p className="wk-line"><strong><Value>{accessibility.value}</Value></strong> <span>accessibility score</span></p>
        <More item={item} />
      </div>
      <Devices item={item} />
    </div>
  )
}

const features = { signifyd: Signifyd, araks: Araks, 'people-movers': PeopleMovers }

// Widths of the cards in twelfths: wide and narrow swap sides row by row, the last row is even.
const spanOf = (i, count) => {
  const row = Math.floor(i / 2)
  if (row === Math.ceil(count / 2) - 1) return count % 2 ? 12 : 6
  return (row + i) % 2 ? 5 : 7
}

// The projects of /work/ and portfolio.iglin.dev. Each item brings its own link (`href`): a project page or the live site.
// `intro` is the heading and lead of the hero; `skills` adds a last section with a list of them.
export default function Showcase({ items: all, intro, skills }) {
  const [filter, setFilter] = useState('all')
  const years = Math.max(0, new Date().getFullYear() - 2010)
  const matching = (id) => all.filter((c) => id === 'all' || c.kind === id)
  const items = matching(filter)
  const large = items.filter((c) => c.feature)
  const cards = items.filter((c) => !c.feature)
  // Sections alternate their background, whatever the filter leaves on the page.
  const tone = (i) => (i % 2 ? '' : ' wk-section--alt')
  useCaseStudyTracking('[data-case]')
  useTouchScroll(filter)

  // Old links lead to #<case>. Jump there once the page is laid out,
  // since the browser's own jump can land early while images above still load.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id && document.getElementById(id)
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
  }, [])

  return (
    <>
      <section className="wk-hero wk-wrap">
        <HeroArt />
        {intro}
        <ul className="wk-facts">
          <li><strong>{years}+</strong> <span>years in web development</span></li>
          <li className="wk-facts__score"><strong><Value>30 → 100</Value></strong> <span>biggest Lighthouse gain</span></li>
          <li><strong>{all.length}</strong> <span>case studies on this page</span></li>
        </ul>
        <div className="wk-filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === filter} onClick={() => setFilter(f.id)}>
              {f.label} <span>{matching(f.id).length}</span>
            </button>
          ))}
        </div>
      </section>

      {large.map((item, i) => {
        const Feature = features[item.feature]
        return (
          <section key={item.id} id={item.id} data-case={item.id} className={`wk-section${tone(i)}`}>
            <div className="wk-wrap"><Feature item={item} /></div>
          </section>
        )
      })}

      <section className={`wk-section${tone(large.length)}`}>
        <div className="wk-wrap">
          <h2 className="wk-title">More projects</h2>
          <div className="wk-grid">
            {cards.map((item, i) => <Card key={item.id} item={item} span={spanOf(i, cards.length)} />)}
          </div>
        </div>
      </section>

      <section id="earlier" className={`wk-section${tone(large.length + 1)}`}>
        <div className="wk-wrap">
          <h2 className="wk-title">Earlier work</h2>
          <ul className="wk-earlier">
            {earlier.map((e) => (
              <li key={e.title}><span>{e.period}</span><h3>{e.title}</h3><p>{e.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {skills && (
        <section className={`wk-section${tone(large.length + 2)}`}>
          <div className="wk-wrap">
            <h2 className="wk-title">Skills</h2>
            <div className="wk-skills"><Tags items={skills} label="Skills" /></div>
          </div>
        </section>
      )}
    </>
  )
}
