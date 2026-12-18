import { useState, useEffect, type ReactNode } from 'react'
import type { Language, Translations } from '../../types'
import tr from './translations/tr.json'
import en from './translations/en.json'
import { I18nContext } from './I18nContext'

const translations: Record<Language, Translations> = { tr, en }

function getRaw(obj: Record<string, unknown>, path: string): unknown {
  const keys = path.split('.')
  let current: unknown = obj
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key]
    } else {
      return undefined
    }
  }
  return current
}

function getValue(obj: Record<string, unknown>, path: string): string {
  const value = getRaw(obj, path)
  return typeof value === 'string' ? value : path
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    const stored = localStorage.getItem('portfolio_lang')
    if (stored === 'tr' || stored === 'en') return stored
    return navigator.language.startsWith('tr') ? 'tr' : 'en'
  })

  const toggleLang = () => {
    const next = lang === 'tr' ? 'en' : 'tr'
    setLang(next)
    localStorage.setItem('portfolio_lang', next)
  }

  const t = (path: string) => getValue(translations[lang] as unknown as Record<string, unknown>, path)

  const tList = (path: string) => {
    const value = getRaw(translations[lang] as unknown as Record<string, unknown>, path)
    return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : []
  }

  useEffect(() => {
    document.documentElement.lang = lang
    const description = getValue(translations[lang] as unknown as Record<string, unknown>, 'meta.description')
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', description)
    }
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'tr' ? 'tr_TR' : 'en_US')
    document.querySelector('meta[property="og:locale:alternate"]')?.setAttribute('content', lang === 'tr' ? 'en_US' : 'tr_TR')
  }, [lang])

  return (
    <I18nContext.Provider value={{ lang, t, tList, toggleLang }}>
      {children}
    </I18nContext.Provider>
  )
}
