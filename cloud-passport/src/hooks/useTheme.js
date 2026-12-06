import { useState } from 'react'

// Light/dark theme shared by the website and the e-passport.
// Remembers the visitor's choice; first visit follows the device setting.
const readTheme = () => {
  try {
    const saved = localStorage.getItem('sbg-theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('sbg-theme', next) } catch { /* storage unavailable */ }
  }
  return { theme, toggleTheme, themeClass: theme === 'dark' ? ' is-dark' : '' }
}
