import { Fragment, useState, useEffect, useRef } from 'react'
import './Header.css'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '/work/', label: 'Projects', page: true },
  { href: '#estimate', label: 'Estimate' },
  { href: '/services/', label: 'Services', page: true },
]

// `home` is '/' on pages other than the home page, so the section links lead back to it.
// #contact opens the contact popup on any page (see ContactDialog.jsx).
export default function Header({ home = '' }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const burgerRef = useRef(null)
  const navRef = useRef(null)
  const barContactRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The phone menu covers the page, so while it is open: focus starts on its first link,
  // Tab cycles between the links and the close button, and Escape closes it and returns focus.
  useEffect(() => {
    if (!menuOpen) return
    // Only what is visible: on phones the menu's own Contact is hidden and the bar's one is shown.
    const items = () => [...navRef.current.querySelectorAll('a'), barContactRef.current, burgerRef.current]
      .filter((el) => el && el.offsetParent !== null)
    items()[0].focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current.focus()
      } else if (e.key === 'Tab') {
        const list = items()
        const i = list.indexOf(document.activeElement)
        const next = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : (i === list.length - 1 ? 0 : i + 1)
        e.preventDefault()
        list[next].focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const handleNav = () => setMenuOpen(false)

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner">
        <a href={`${home}#hero`} className="header__logo" aria-label="iglin.dev, home">
          <span className="header__logo-name">iglin</span>.dev
        </a>

        <nav id="site-menu" ref={navRef} className={`header__nav${menuOpen ? ' header__nav--open' : ''}`}>
          <div className="header__links">
            {navLinks.map(({ href, label, page }) => (
              <Fragment key={href}>
                <a href={page ? href : `${home}${href}`} className="header__link" onClick={handleNav}>
                  {label}
                </a>{' '}
              </Fragment>
            ))}
          </div>
          <a href="#contact" className="header__btn" onClick={handleNav}>Contact</a>
        </nav>

        {/* On phones the nav collapses into the burger, so Contact stays in the bar next to it. */}
        <a ref={barContactRef} href="#contact" className="header__btn header__btn--bar" onClick={handleNav}>Contact</a>

        <button
          ref={burgerRef}
          type="button"
          className={`header__burger${menuOpen ? ' header__burger--open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
