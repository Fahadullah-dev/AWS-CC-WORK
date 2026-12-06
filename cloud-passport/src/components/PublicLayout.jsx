import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import SpaceBlocks from './sbg/SpaceBlocks'
import '../styles/sbg.css'

const TITLES = {
  '/home': 'AWS SBG at Murdoch University – Dubai Campus',
  '/events': 'Past events · AWS SBG Murdoch Dubai',
  '/learningHub': 'Learning Hub · AWS SBG Murdoch Dubai',
  '/team': 'Team · AWS SBG Murdoch Dubai',
  '/contact': 'Contact · AWS SBG Murdoch Dubai',
  '/passport-gateway': 'Builder Passport · AWS SBG Murdoch Dubai',
}

const initialTheme = () => {
  try {
    const saved = localStorage.getItem('sbg-theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function PublicLayout() {
  const { pathname } = useLocation()
  const [theme, setTheme] = useState(initialTheme)
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('sbg-theme', next) } catch { /* storage unavailable */ }
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = TITLES[pathname] || TITLES['/home']
  }, [pathname])

  return (
    <div className={`sbg${theme === 'dark' ? ' is-dark' : ''}`}>
      <SpaceBlocks />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="sbg-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
