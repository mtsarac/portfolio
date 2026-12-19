import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { pathFor, routeFromPath } from './features/routing/siteRoutes'

const path = window.location.pathname
const route = routeFromPath(path)
const legacyCaseStudy = window.location.hash === '#/case-study/backup-platform'
const rememberedLanguage = localStorage.getItem('portfolio_lang')

if (legacyCaseStudy) {
  window.location.replace(pathFor(route.lang, 'case-study'))
} else if (path === '/' && rememberedLanguage === 'tr') {
  window.location.replace(pathFor('tr', 'home'))
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
