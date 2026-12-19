import { createContext } from 'react'
import type { Language } from '../../types'
import type { SitePage } from '../routing/siteRoutes'

export interface I18nContextType {
  lang: Language
  page: SitePage
  t: (path: string) => string
  tList: (path: string) => string[]
}

export const I18nContext = createContext<I18nContextType | null>(null)
