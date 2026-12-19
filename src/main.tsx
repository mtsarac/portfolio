import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { isKnownPath, pathFor, routeFromPath } from './features/routing/siteRoutes'

const path = window.location.pathname
const route = routeFromPath(path)
const rememberedLanguage = localStorage.getItem('portfolio_lang')
const legacyCaseStudy = window.location.hash === '#/case-study/backup-platform'

function redirectTarget(): string | null {
  if (legacyCaseStudy) {
    const lang = rememberedLanguage === 'tr' ? 'tr' : route.lang
    return `${pathFor(lang, 'case-study')}${window.location.search}`
  }
  if (path === '/' && rememberedLanguage === 'tr') {
    return `${pathFor('tr', 'home')}${window.location.search}${window.location.hash}`
  }
  return null
}

const target = redirectTarget()

if (target) {
  window.location.replace(target)
} else {
  const rootElement = document.getElementById('root')!
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  )
  const canHydrate =
    rootElement.hasChildNodes() &&
    isKnownPath(path) &&
    document.documentElement.lang === route.lang

  if (canHydrate) {
    hydrateRoot(rootElement, app)
  } else {
    rootElement.replaceChildren()
    createRoot(rootElement).render(app)
  }
}
