import { useI18n } from '../hooks/useI18n'
import { useLogger } from '../hooks/useLogger'
import { useHashRoute } from '../hooks/useHashRoute'
import { pathFor } from '../features/routing/siteRoutes'
import { LangToggle } from '../features/i18n/LangToggle'
import { ThemeToggle } from '../features/theme/ThemeToggle'
import { useEffect, useRef, useState } from 'react'

const NAV_ITEMS = ['projects', 'experience', 'skills', 'about', 'contact'] as const

export function Navbar() {
  const { t, lang } = useI18n()
  const { logger } = useLogger()
  const hash = useHashRoute()
  const homePath = pathFor(lang, 'home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [hash])

  const close = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    mobileMenuRef.current?.querySelector<HTMLElement>('a[href], button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuToggleRef.current?.focus()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow ${
        scrolled ? 'shadow-sm bg-white/80 backdrop-blur-lg border-b border-neutral-200/50 dark:bg-neutral-950/80 dark:border-neutral-800/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href={`${homePath}#hero`} className="text-lg font-semibold text-neutral-900 dark:text-neutral-100" onClick={close}>
          MS
        </a>

        <div className="hidden sm:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`${homePath}#${item}`}
              onClick={() => logger.logEvent('nav_click', { section: item })}
              className={`text-sm transition-colors ${
                activeSection === item
                  ? 'text-brand dark:text-brand-light'
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
              }`}
            >
              {t(`nav.${item}`)}
            </a>
          ))}
          <div className="flex items-center gap-2 ml-2 border-l border-neutral-200 dark:border-neutral-700 pl-3">
            <ThemeToggle />
            <LangToggle />
          </div>
        </div>

        <button
          ref={menuToggleRef}
          className="sm:hidden p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-current mb-1" />
          <div className="w-5 h-0.5 bg-current" />
        </button>
      </div>

      {menuOpen && (
        <div ref={mobileMenuRef} id="mobile-menu" className="sm:hidden border-t border-neutral-300 bg-white/95 backdrop-blur-lg shadow-md dark:border-neutral-700 dark:bg-neutral-950/95">
          <div className="px-4 py-4 flex flex-col items-center gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`${homePath}#${item}`}
                onClick={() => { logger.logEvent('nav_click', { section: item }); close() }}
              className={`text-sm transition-colors ${
                activeSection === item
                  ? 'text-brand dark:text-brand-light'
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
              }`}
              >
                {t(`nav.${item}`)}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-2 border-t border-neutral-300 dark:border-neutral-700">
              <ThemeToggle />
              <LangToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
