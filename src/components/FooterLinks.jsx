import { useState } from 'react'
import { track } from '../lib/analytics'

const EMAIL = 'roman@iglin.dev'

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/roman-iglin/' },
  { label: 'GitHub', href: 'https://github.com/romago' },
  {
    label: 'IONOS Agency Partner',
    href: 'https://partnernetwork.ionos.com/partner/roman.iglin?origin=PartnerBadge',
    rel: 'nofollow noopener noreferrer',
  },
  { label: 'Previous site (iglin.us)', href: 'https://iglin.us' },
  { label: 'Free speed audit', href: '/services/landing-page-speed-optimization/#speed' },
  { label: 'All services', href: '/services/' },
  { label: 'Articles', href: '/articles/' },
]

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

// Email, profiles and site links in the footer of every page of the main site. The portfolio has its own footer without them.
export default function FooterLinks() {
  return (
    <div className="footer__group">
      <p className="footer__label">Useful links</p>
      <div className="footer__email">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <CopyEmail />
      </div>
      <ul className="footer__useful">
        {links.map(({ label, href, rel = 'noopener noreferrer' }) => (
          <li key={label}>
            <a href={href} {...(href.startsWith('http') && { target: '_blank', rel })}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
