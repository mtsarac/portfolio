import type { Language } from '../../types'

export type SitePage = 'home' | 'case-study'

export interface SiteRoute {
  lang: Language
  page: SitePage
}

export const SITE_URL = 'https://msarac.me'

const CASE_STUDY_SEGMENTS = ['case-study', 'backup-platform']

export function routeFromPath(pathname: string): SiteRoute {
  const segments = pathname.split('/').filter(Boolean)
  const lang: Language = segments[0] === 'tr' ? 'tr' : 'en'
  const rest = lang === 'tr' ? segments.slice(1) : segments
  const page: SitePage = rest.join('/') === CASE_STUDY_SEGMENTS.join('/') ? 'case-study' : 'home'
  return { lang, page }
}

export function pathFor(lang: Language, page: SitePage): string {
  const segments = page === 'case-study' ? CASE_STUDY_SEGMENTS : []
  return `/${[...(lang === 'tr' ? ['tr'] : []), ...segments].join('/')}${segments.length || lang === 'tr' ? '/' : ''}`
}

export function urlFor(lang: Language, page: SitePage): string {
  return `${SITE_URL}${pathFor(lang, page)}`
}

export function otherLanguage(lang: Language): Language {
  return lang === 'tr' ? 'en' : 'tr'
}

export const SITE_PAGES: SitePage[] = ['home', 'case-study']
export const SITE_LANGUAGES: Language[] = ['en', 'tr']

export function isKnownPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return SITE_LANGUAGES.some((lang) =>
    SITE_PAGES.some((page) => (pathFor(lang, page).replace(/\/+$/, '') || '/') === normalized),
  )
}
