import { useCallback, useEffect, useSyncExternalStore, type ReactNode } from 'react'
import type { ResolvedTheme, ThemeChoice } from '../../types'
import { ThemeContext } from './ThemeContext'
import { prefersDarkScheme, subscribeColorScheme } from './colorScheme'

const STORAGE_KEY = 'portfolio_theme'
const CHANGE_EVENT = 'portfolio-theme-change'

function readChoice(): ThemeChoice {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  return 'system'
}

function subscribeChoice(onChange: () => void): () => void {
  window.addEventListener('storage', onChange)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const choice = useSyncExternalStore<ThemeChoice>(subscribeChoice, readChoice, () => 'system')
  const prefersDark = useSyncExternalStore(subscribeColorScheme, prefersDarkScheme, () => false)
  const resolved: ResolvedTheme = choice === 'system' ? (prefersDark ? 'dark' : 'light') : choice

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolved === 'dark')
  }, [resolved])

  const setTheme = useCallback((next: ThemeChoice) => {
    localStorage.setItem(STORAGE_KEY, next)
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }, [])

  return (
    <ThemeContext.Provider value={{ choice, resolved, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
