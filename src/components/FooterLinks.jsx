import { useState } from 'react'
import { track } from '../lib/analytics'
import { serviceGroups } from '../services/nav'

const EMAIL = 'roman@iglin.dev'

const siteGroups = [
  {
    label: 'Free tools',
    links: [
      { label: 'Free speed audit', href: '/services/landing-page-speed-optimization/#speed' },
      { label: 'One-time secret link', href: '/secret/' },
    ],
  },
  {
    label: 'Explore',
    links: [
      { label: 'Projects', href: '/work/' },
      { label: 'All services', href: '/services/' },
      { label: 'Articles', href: '/articles/' },
      { label: 'Previous site (iglin.us)', href: 'https://iglin.us' },
    ],
  },
  {
    label: 'Profiles',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/roman-iglin/' },
      { label: 'GitHub', href: 'https://github.com/romago' },
      { label: 'IONOS Agency Partner', href: 'https://partnernetwork.ionos.com/partner/roman.iglin?origin=PartnerBadge' },
    ],
  },
]

const serviceLinks = serviceGroups.map(({ label, pages }) => ({
  label,
  links: pages.map((p) => ({ label: p.label, href: `/services/${p.slug}/` })),
}))

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      track('copy_email')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  return (
    <button type="button" className="footer__copy" onClick={copy} title="Copy email address">
      <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {copied
          ? <path d="M3 9.5l4 4 8-9" />
          : <><rect x="6" y="6" width="10" height="10" rx="2" /><path d="M12 6V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /></>}
      </svg>
      <span className="footer__sr" role="status">{copied ? 'Email address copied' : 'Copy email address'}</span>
    </button>
  )
}

function Group({ label, links }) {
  return (
    <nav aria-label={label}>
      <p className="footer__label">{label}</p>
      <ul>
        {links.map(({ label: text, href }) => (
          <li key={text}>
            <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'nofollow noopener noreferrer' })}>{text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// Two rows of link groups in the footer of every page of the main site: the services, then the rest of the site and the contacts.
// The portfolio has its own footer without them.
export default function FooterLinks() {
  return (
    <>
      <div className="footer__groups">
        {serviceLinks.map((g) => <Group key={g.label} {...g} />)}
      </div>
      <div className="footer__groups">
        {siteGroups.map((g) => <Group key={g.label} {...g} />)}
        <div>
          <p className="footer__label">Contact</p>
          <div className="footer__email">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <CopyEmail />
          </div>
        </div>
      </div>
    </>
  )
}
