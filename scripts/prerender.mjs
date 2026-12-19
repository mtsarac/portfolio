import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { render } from '../.ssr/entry-server.js'
import en from '../src/features/i18n/translations/en.json'
import tr from '../src/features/i18n/translations/tr.json'
import { backupPlatformCaseStudy } from '../src/features/case-study/caseStudyData.ts'
import { pathFor, SITE_LANGUAGES, SITE_PAGES, SITE_URL, urlFor } from '../src/features/routing/siteRoutes.ts'

const translations = { en, tr }

const escapeHtml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function seoBlock(lang, page) {
  const t = translations[lang]
  const caseStudy = backupPlatformCaseStudy[lang]
  const title = page === 'home'
    ? `${t.hero.title} - ${lang === 'tr' ? 'Portfolyo' : 'Portfolio'}`
    : `${caseStudy.title} - ${t.hero.title}`
  const description = page === 'home' ? t.meta.description : `${caseStudy.title}. ${t.hero.subtitle}.`
  const canonical = urlFor(lang, page)
  const image = `${SITE_URL}/og/portfolio-${lang}.png`
  const locale = lang === 'tr' ? 'tr_TR' : 'en_US'
  const alternateLocale = lang === 'tr' ? 'en_US' : 'tr_TR'
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: t.hero.title,
    jobTitle: t.hero.subtitle,
    url: `${SITE_URL}/`,
    email: 'mtsarac03@gmail.com',
    sameAs: ['https://github.com/mtsarac', 'https://linkedin.com/in/mtsarac'],
  }
  const jsonLd = JSON.stringify(person).replaceAll('<', '\\u003c')

  return [
    `    <title>${escapeHtml(title)}</title>`,
    `    <meta name="description" content="${escapeHtml(description)}" />`,
    `    <link rel="canonical" href="${canonical}" />`,
    `    <link rel="alternate" hreflang="en" href="${urlFor('en', page)}" />`,
    `    <link rel="alternate" hreflang="tr" href="${urlFor('tr', page)}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${urlFor('en', page)}" />`,
    `    <meta property="og:title" content="${escapeHtml(title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(description)}" />`,
    `    <meta property="og:image" content="${image}" />`,
    '    <meta property="og:image:width" content="1200" />',
    '    <meta property="og:image:height" content="630" />',
    `    <meta property="og:url" content="${canonical}" />`,
    '    <meta property="og:type" content="website" />',
    `    <meta property="og:locale" content="${locale}" />`,
    `    <meta property="og:locale:alternate" content="${alternateLocale}" />`,
    '    <meta name="twitter:card" content="summary_large_image" />',
    `    <meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `    <meta name="twitter:image" content="${image}" />`,
    `    <script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n')
}

function outputPath(route) {
  return route.path === '/' ? 'index.html' : join(route.path.slice(1), 'index.html')
}

const template = await readFile(join('dist', 'index.html'), 'utf8')
const routes = SITE_LANGUAGES.flatMap((lang) => SITE_PAGES.map((page) => ({ lang, page, path: pathFor(lang, page) })))

for (const route of routes) {
  const html = template
    .replace('<html lang="en">', `<html lang="${route.lang}">`)
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, `<!--seo:start-->\n${seoBlock(route.lang, route.page)}\n    <!--seo:end-->`)
    .replace('<div id="root"></div>', `<div id="root">${render(route.path)}</div>`)
  const target = join('dist', outputPath(route))
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
}

const lastmod = new Date().toISOString().slice(0, 10)
const entries = routes
  .map((route) => `  <url>\n    <loc>${urlFor(route.lang, route.page)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
await writeFile(join('dist', 'sitemap.xml'), sitemap)

console.log(`Prerendered ${routes.length} pages and wrote sitemap.xml (lastmod ${lastmod})`)
