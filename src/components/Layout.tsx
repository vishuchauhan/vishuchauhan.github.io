import { useEffect, useRef, useState } from 'react'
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

const mobileNav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/consulting', label: 'Consulting' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/lab', label: 'Decision Lab' },
  { to: '/recruiter', label: 'Recruiter Mode' },
  { to: '/contact', label: 'Contact' },
  { to: '/contact#resume', label: 'Résumé' },
]

const DESKTOP = '(min-width: 1081px)'

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const btn = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setOpen(false)
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { setTimeout(() => el.scrollIntoView(), 0); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  // Scroll lock, Escape, focus handling, and closing when the viewport becomes desktop-sized.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    drawer.current?.querySelector('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus() }
    }
    const mq = window.matchMedia(DESKTOP)
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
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
          <nav className="primary" aria-label="Primary">
            <ul>
              {nav.map((n) => (
                <li key={n.to}><NavLink to={n.to}>{n.label}</NavLink></li>
              ))}
              <li><NavLink to="/contact">Contact &amp; résumé</NavLink></li>
            </ul>
            <Link to="/recruiter" className="btn btn--layout primary__hiring">Recruiter Mode</Link>
          </nav>
          <button
            ref={btn}
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      {/* The drawer is a sibling of the header, not a child: the header is sticky and any
          transformed or filtered ancestor would become the containing block of a fixed panel. */}
      <div id="mobile-nav" ref={drawer} className={`drawer${open ? ' is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {mobileNav.map((n) => (
              <li key={n.label}>
                {n.to.includes('#')
                  ? <Link to={n.to} onClick={() => setOpen(false)}>{n.label}</Link>
                  : <NavLink to={n.to} end={n.end} onClick={() => setOpen(false)}>{n.label}</NavLink>}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <main id="main" tabIndex={-1} inert={open}>
        <Outlet />
      </main>
      <footer className="footer" inert={open}>
        <div className="wrap">
          <p className="footer__motto">Understand the system. Challenge the assumptions. Improve the decision.</p>
          <div className="footer__row">
            <p className="footer__name">Vishu Chauhan <span>MS Business Analytics, Gies College of Business, University of Illinois Urbana-Champaign</span></p>
            <ul className="footer__links">
              <li><a href={`mailto:${site.emailSchool}`}>{site.emailSchool}</a></li>
              <li><a href={site.linkedin} rel="noopener">LinkedIn</a></li>
              <li><a href={site.github} rel="noopener">GitHub</a></li>
              <li><Link to="/contact#resume">Résumé</Link></li>
            </ul>
          </div>
          <p className="footer__fine muted">© 2026 Vishu Chauhan <span aria-hidden="true">·</span> <Link to="/colophon">Site credits</Link></p>
        </div>
      </footer>
    </>
  )
}
