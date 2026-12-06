import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const NAV = [
  { to: '/home', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/learningHub', label: 'Learning Hub' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  const linkClass = ({ isActive }) => `sbg-nav__link${isActive ? ' is-active' : ''}`

  return (
    <>
      <header className="sbg-nav">
        <div className="sbg-wrap">
          <Link to="/home" className="sbg-nav__logo" aria-label="AWS SBG at Murdoch University – Dubai Campus, home">
            <img src={theme === 'dark' ? '/brand/sbg-banner-dark.png' : '/brand/sbg-banner-light.png'} alt="AWS Student Builder Groups, Murdoch University Dubai Campus" />
          </Link>
          <nav aria-label="Main">
            <ul className="sbg-nav__links">
              {NAV.map((n) => (
                <li key={n.to}><NavLink to={n.to} className={linkClass}>{n.label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="sbg-nav__actions">
            <button
              type="button"
              className="sbg-theme"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
            <Link to="/passport-gateway" className="sbg-btn sbg-btn--primary sbg-nav__cta">Join the group <span className="sbg-arrow">→</span></Link>
            <button className="sbg-nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>
      <div className={`sbg-drawer${open ? ' is-open' : ''}`}>
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} onClick={close} className={({ isActive }) => (isActive ? 'is-active' : '')}>{n.label}</NavLink>
        ))}
        <Link to="/passport-gateway" onClick={close} style={{ color: 'var(--orange)' }}>Join the group →</Link>
      </div>
    </>
  )
}
