import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../content/site'

const nav = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/consulting', label: 'Consulting' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/lab', label: 'Decision Lab' },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setOpen(false)
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead">
        <div className="wrap masthead__row">
          <Link to="/" className="wordmark" aria-label="Vishu Chauhan, home">
            <span className="wordmark__name">Vishu Chauhan</span>
            <span className="wordmark__role">MS Business Analytics, Illinois</span>
          </Link>
          <nav className={`primary ${open ? 'is-open' : ''}`} aria-label="Primary" id="primary-nav">
            <ul>
              {nav.map((n) => (
                <li key={n.to}><NavLink to={n.to}>{n.label}</NavLink></li>
              ))}
              <li className="primary__contact"><NavLink to="/contact">Contact &amp; résumé</NavLink></li>
            </ul>
            <Link to="/recruiter" className="btn btn--layout primary__hiring">Hiring? Pick a role</Link>
          </nav>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="wrap footer__grid">
          <div>
            <p className="footer__name">Vishu Chauhan</p>
            <p className="muted">MS Business Analytics candidate, Gies College of Business, University of Illinois Urbana-Champaign.</p>
          </div>
          <ul className="footer__links">
            <li><a href={`mailto:${site.emailSchool}`}>{site.emailSchool}</a></li>
            <li><a href={site.linkedin} rel="noopener">LinkedIn</a></li>
            <li><a href={site.github} rel="noopener">GitHub</a></li>
            <li><Link to="/colophon">How this site was built</Link></li>
          </ul>
        </div>
        <div className="wrap footer__fine muted">
          Built with React and TypeScript, developed with AI assistance (Claude) under my direction; see the <Link to="/colophon">colophon</Link> for sources and attribution. Prepared for ACCY 593, Fall 2026.
        </div>
      </footer>
    </>
  )
}
