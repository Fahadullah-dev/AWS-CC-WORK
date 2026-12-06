import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import '../styles/sbg.css'

const TITLES = {
  '/home': 'AWS SBG at Murdoch University – Dubai Campus',
  '/events': 'Past events · AWS SBG Murdoch Dubai',
  '/learningHub': 'Learning Hub · AWS SBG Murdoch Dubai',
  '/team': 'Team · AWS SBG Murdoch Dubai',
  '/contact': 'Contact · AWS SBG Murdoch Dubai',
  '/passport-gateway': 'Builder Passport · AWS SBG Murdoch Dubai',
}

export default function PublicLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = TITLES[pathname] || TITLES['/home']
  }, [pathname])

  return (
    <div className="sbg">
      <Navbar />
      <main className="sbg-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
