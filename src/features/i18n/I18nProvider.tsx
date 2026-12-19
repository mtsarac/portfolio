import { useEffect, type ReactNode } from 'react'
import type { Language, Translations } from '../../types'
import type { SitePage } from '../routing/siteRoutes'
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

export function I18nProvider({ children, lang, page }: { children: ReactNode; lang: Language; page: SitePage }) {
  const t = (path: string) => getValue(translations[lang] as unknown as Record<string, unknown>, path)

  const tList = (path: string) => {
    const value = getRaw(translations[lang] as unknown as Record<string, unknown>, path)
    return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : []
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <I18nContext.Provider value={{ lang, page, t, tList }}>
      {children}
    </I18nContext.Provider>
  )
}
