// Pieces shared by /work/ and the project pages.
import { useEffect, useRef } from 'react'
import { Shot } from '../portfolio/CaseStudy'
import { heading } from '../services/heading'
import { linkOf } from './linkOf'

const isLong = (shot) => shot.height / shot.width > 1.5

// Where a click on a screenshot goes: a project page, the enlarged screenshot, or nowhere.
function Frame({ className, href, target, rel, onOpen, shot, children }) {
  if (href) return <a className={className} href={href} target={target} rel={rel} tabIndex={-1} aria-hidden="true">{children}</a>
  if (onOpen) {
    return (
      <button type="button" className={className} onClick={() => onOpen(shot)} aria-label={`Open screenshot: ${shot.alt}`}>
        {children}
      </button>
    )
  }
  return <div className={className}>{children}</div>
}

// The top of a browser window: the site's address and, on the right, what hovering the window does.
function Bar({ shot }) {
  const hint = shot.video ? 'Hover to play' : isLong(shot) && 'Hover to scroll'
  return (
    <span className="wk-browser__bar" aria-hidden="true">
      <i /><i /><i />
      <span className="wk-browser__domain">{shot.domain}</span>{' '}
      {hint && (
        <span className="wk-hint">
          <svg viewBox="0 0 12 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            {shot.video ? <path d="M2 4.2v9.6L10 9z" /> : <><rect x="1" y="1" width="10" height="16" rx="5" /><path className="wk-hint__wheel" d="M6 4.6v2.6" /></>}
          </svg>
          {hint}
        </span>
      )}
    </span>
  )
}

export function Browser({ shot, ...frame }) {
  return (
    <Frame className={`wk-browser${isLong(shot) ? ' wk-scroll' : ''}`} shot={shot} {...frame}>
      <Bar shot={shot} />
      <span className="wk-browser__screen"><Shot shot={shot} loading="lazy" decoding="async" /></span>
    </Frame>
  )
}

export function Phone({ shot, ...frame }) {
  return (
    <Frame className={`wk-phone${shot.height / shot.width > 3 ? ' wk-scroll' : ''}`} shot={shot} {...frame}>
      <span className="wk-phone__screen"><Shot shot={shot} loading="lazy" decoding="async" /></span>
    </Frame>
  )
}

// "30 → 96" with a drawn arrow, read aloud as "30 to 96".
export function Value({ children }) {
  const [from, to] = children.split(' → ')
  if (!to) return children
  return (
    <>
      {from}
      <svg className="wk-arrow" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 10h19M13.5 2.5 21 10l-7.5 7.5" />
      </svg>
      <span className="wk-sr"> to </span>
      {to}
    </>
  )
}

export function Quote({ quote, className = '' }) {
  return (
    <figure className={`wk-quote ${className}`}>
      <blockquote><p>“{quote.text}”</p></blockquote>
      <figcaption><strong>{quote.author}</strong> <span>{quote.role}</span></figcaption>
    </figure>
  )
}

export function Tags({ items, label }) {
  return <ul className="wk-tags" aria-label={label}>{items.map((t) => <li key={t}>{t}</li>)}</ul>
}

const moreClass = (item) => `wk-more${item.external ? ' wk-more--out' : ''}`

export const More = ({ item }) => (
  <a className={moreClass(item)} {...linkOf(item)} aria-label={`${item.more || 'View project'}: ${item.title}`}>{item.more || 'View project'}</a>
)

// The regional site is shown as a silent video that plays on hover, or on screen on touch devices.
function CardVideo({ shot }) {
  const ref = useRef(null)
  useEffect(() => {
    const video = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const play = () => video.play().catch(() => {})
    const stop = () => video.pause()
    if (window.matchMedia('(hover: none)').matches) {
      const observer = new IntersectionObserver(([e]) => (e.intersectionRatio >= 0.7 ? play() : stop()), { threshold: [0, 0.7] })
      observer.observe(video)
      return () => observer.disconnect()
    }
    const card = video.closest('.wk-card')
    card.addEventListener('mouseenter', play)
    card.addEventListener('mouseleave', stop)
    return () => {
      card.removeEventListener('mouseenter', play)
      card.removeEventListener('mouseleave', stop)
    }
  }, [])
  return <video ref={ref} src={shot.video} poster={shot.src} width={shot.width} height={shot.height} muted loop playsInline preload="none" aria-label={shot.alt} />
}

// A small case card. The title's link covers the whole card, so hovering anywhere scrolls the screenshot.
// A project of several sites lists them in `links`; the card itself leads to the first.
export function Card({ item, span }) {
  const shot = item.project.visual.browser
  return (
    <article id={item.id} data-case={item.id} className={`wk-card${isLong(shot) ? ' wk-scroll' : ''}`} style={{ '--span': span }}>
      <Bar shot={shot} />
      <div className="wk-card__screen">
        {shot.video ? <CardVideo shot={shot} /> : <Shot shot={shot} loading="lazy" decoding="async" />}
      </div>
      <div className="wk-card__text">
        <h3>{item.href ? <a {...linkOf(item)}>{heading(item.title)}</a> : heading(item.title)}</h3>
        <p>{item.short}</p>
        <div className="wk-card__foot">
          {item.stat && <p className="wk-card__stat"><strong><Value>{item.stat[0]}</Value></strong> <span>{item.stat[1]}</span></p>}
          {item.tags && <Tags items={item.tags} label="Tech stack" />}
          {item.links
            ? <div className="wk-card__links">{item.links.map((l) => <More key={l.href} item={l} />)}</div>
            : item.href && <span className={moreClass(item)} aria-hidden="true">{item.more || 'View project'}</span>}
        </div>
      </div>
    </article>
  )
}

export function Cta({ title }) {
  return (
    <section className="wk-cta" aria-labelledby="wk-cta-title">
      <div className="wk-wrap">
        <h2 id="wk-cta-title">{heading(title)}</h2>
        <p>Tell me what you need. You get a ballpark price and timeline in about 20 seconds.</p>
        <a href="/#estimate">Get an estimate</a>
      </div>
    </section>
  )
}
