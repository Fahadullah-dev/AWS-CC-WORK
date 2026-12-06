import { Link } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import SpaceBlocks from './sbg/SpaceBlocks'
import '../styles/sbg.css'
import '../styles/epassport.css'

// Shared frame for the e-passport screens (login, member dashboard, admin),
// styled to match the public website.
export default function EpShell({ tabs = [], active, onSelect, actions = [], width = 680, children }) {
  const { theme, toggleTheme, themeClass } = useTheme()

  return (
    <div className={`sbg ep${themeClass}`}>
      <SpaceBlocks />
      <div className="ep-wrap" style={{ '--ep-width': `${width}px` }}>
        <header className="ep-top">
          <Link to="/home" className="ep-top__logo" aria-label="Back to the AWS SBG website">
            <img src={theme === 'dark' ? '/brand/sbg-banner-dark.png' : '/brand/sbg-banner-light.png'} alt="AWS Student Builder Groups, Murdoch University Dubai Campus" />
          </Link>
          <div className="ep-top__actions">
            <Link to="/home" className="ep-top__home">←<span> Website</span></Link>
          <button
            type="button"
            className="sbg-theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          </div>
        </header>

        {(tabs.length > 0 || actions.length > 0) && (
          <nav className="ep-tabs" aria-label="Passport sections">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                type="button"
                className={`ep-tab${active === i ? ' is-active' : ''}`}
                style={{ '--tab': t.color }}
                onClick={() => onSelect(i)}
              >
                <i aria-hidden="true" />
                {t.label}
              </button>
            ))}
            {actions.map((a) => (
              <button key={a.label} type="button" className={`ep-tab ep-tab--${a.kind || 'plain'}`} onClick={a.onClick}>
                {a.label}
              </button>
            ))}
          </nav>
        )}

        <main className="ep-card">{children}</main>
        <p className="ep-foot">AWS SBG at Murdoch University – Dubai Campus · Builder Passport</p>
      </div>
    </div>
  )
}
