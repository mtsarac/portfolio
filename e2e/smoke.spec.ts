import { test, expect, type Locator, type Page, type Route } from '@playwright/test'

const SECTION_IDS = ['hero', 'projects', 'experience', 'skills', 'about', 'contact']

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 500, height: 900 },
]

function effectiveOpacity(locator: Locator): Promise<number> {
  return locator.evaluate((element) => {
    let opacity = 1
    for (let node: Element | null = element; node; node = node.parentElement) {
      opacity *= Number.parseFloat(getComputedStyle(node).opacity)
    }
    return opacity
  })
}

async function expectVisibleWithOpacity(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible()
  await expect.poll(() => effectiveOpacity(locator)).toBeGreaterThan(0.99)
}

async function expectSectionContent(section: Locator): Promise<void> {
  await expectVisibleWithOpacity(section.locator('h1, h2').first())
  await expectVisibleWithOpacity(section.locator('h3, p, li, a').first())

  for (const cardTitle of await section.locator('h3').all()) {
    await expectVisibleWithOpacity(cardTitle)
  }
}

for (const viewport of VIEWPORTS) {
  test(`every section heading, card and first item stay visible at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')

    const sectionIds = await page.locator('main section[id]').evaluateAll((sections) => sections.map((section) => section.id))
    expect(sectionIds).toEqual(SECTION_IDS)

    for (const id of SECTION_IDS) {
      const section = page.locator(`#${id}`)
      await section.scrollIntoViewIfNeeded()
      await expectSectionContent(section)
    }

    await page.evaluate(() => window.scrollTo(0, 0))

    for (const id of SECTION_IDS) {
      await expectSectionContent(page.locator(`#${id}`))
    }
  })
}

test('a malformed URL hash does not crash the page', async ({ page }) => {
  await page.goto('/#%')
  await expect(page.locator('#hero h1')).toBeVisible()
})

test('opens the Backup Platform case study and returns to projects', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /case study/i }).click()
  await expect(page).toHaveURL(/\/case-study\/backup-platform\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Backup Platform')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await page.getByRole('link', { name: 'Projects' }).first().click()
  await expect(page.locator('#projects')).toBeVisible()
})

test('terminal Tab leaves the input when there is nothing to complete', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const input = page.getByLabel('Terminal command')

  await input.focus()
  await input.press('Tab')
  await expect(input).not.toBeFocused()

  await input.focus()
  await input.press('Shift+Tab')
  await expect(input).not.toBeFocused()

  await input.focus()
  await input.press('Escape')
  await expect(input).not.toBeFocused()
})

test('language toggle opens the Turkish URL with Turkish terminal output', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const input = page.locator('#terminal-input')
  const log = page.getByRole('log')

  await input.fill('whoami')
  await input.press('Enter')
  await expect(log).toContainText('Junior Full-Stack Developer')

  await page.getByRole('link', { name: /Türkçeye geç/ }).click()
  await expect(page).toHaveURL(/\/tr\/$/)

  const turkishInput = page.locator('#terminal-input')
  await turkishInput.fill('help')
  await turkishInput.press('Enter')
  await expect(page.getByRole('log')).toContainText('komutları listele')
})

test('case study opens directly from its URL', async ({ page }) => {
  await page.goto('/case-study/backup-platform/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Backup Platform')
})

test('serves prerendered HTML for each language without running JavaScript', async ({ request }) => {
  const english = await (await request.get('/')).text()
  const turkish = await (await request.get('/tr/')).text()
  const turkishCaseStudy = await (await request.get('/tr/case-study/backup-platform/')).text()

  expect(english).toContain('<html lang="en">')
  expect(english).toContain('I build backend services and web interfaces')
  expect(english).toContain('>Projects<')
  expect(english).toContain('content="https://msarac.me/og/portfolio-en.png"')
  expect(english).not.toContain('<div id="root"></div>')

  expect(turkish).toContain('<html lang="tr">')
  expect(turkish).toContain('backend servisleri ve web arayüzleri')
  expect(turkish).toContain('>Projeler<')
  expect(turkish).toContain('content="https://msarac.me/og/portfolio-tr.png"')
  expect(turkish).not.toContain('<div id="root"></div>')

  expect(turkishCaseStudy).toContain('<html lang="tr">')
  expect(turkishCaseStudy).toContain('Backup Platform')
  expect(turkishCaseStudy).not.toContain('<div id="root"></div>')
})

async function holdBundle(page: Page): Promise<() => void> {
  let release = () => {}
  const gate = new Promise<void>((resolve) => { release = resolve })
  await page.route('**/assets/*.js', async (route) => {
    await gate
    await route.continue()
  })
  return release
}

for (const path of ['/', '/tr/']) {
  test(`reuses the prerendered h1 when the bundle runs on ${path}`, async ({ page }) => {
    const release = await holdBundle(page)
    await page.goto(path, { waitUntil: 'commit' })
    const heading = page.locator('#hero h1')
    await heading.waitFor()
    await heading.evaluate((element) => element.setAttribute('data-prerendered', 'true'))
    release()
    await page.waitForLoadState('load')
    await expect(page.locator('#hero h1')).toHaveAttribute('data-prerendered', 'true')
  })
}

test('renders an unknown Turkish path without a hydration error', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('/tr/unknown')
  await expect(page.locator('#hero h1')).toBeVisible()
  expect(errors.filter((text) => /hydrat/i.test(text))).toEqual([])
})

test('keeps the hash when redirecting / to /tr/', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio_lang', 'tr'))
  await page.goto('/#projects')
  await expect(page).toHaveURL(/\/tr\/#projects$/)
})

test('keeps search and hash when redirecting / to /tr/', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio_lang', 'tr'))
  await page.goto('/?utm_source=x#contact')
  await expect(page).toHaveURL(/\/tr\/\?utm_source=x#contact$/)
})

test('sends a legacy case study hash to the Turkish page when Turkish is remembered', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio_lang', 'tr'))
  await page.goto('/#/case-study/backup-platform')
  await expect(page).toHaveURL(/\/tr\/case-study\/backup-platform\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Backup Platform')
})

const WANETRA_RELEASE_URL = 'https://api.github.com/repos/mtsarac/Wanetra/releases/latest'
const WANETRA_RELEASE_TAG = 'v9.8.7'
const WANETRA_DESTINATION_EN = 'Source on GitHub, actively developed'
const WANETRA_DESTINATION_TR = "GitHub'da kaynak kodu, aktif geliştirme"
const WANETRA_WITH_RELEASE_EN = `${WANETRA_DESTINATION_EN}, latest release ${WANETRA_RELEASE_TAG}`
const WANETRA_WITH_RELEASE_TR = `${WANETRA_DESTINATION_TR}, son sürüm ${WANETRA_RELEASE_TAG}`

const WANETRA_FAILURES = [
  { name: 'an API error', reply: (route: Route) => route.fulfill({ status: 500, json: { message: 'server error' }, headers: { 'access-control-allow-origin': '*' } }) },
  { name: 'a rate limit', reply: (route: Route) => route.fulfill({ status: 403, json: { message: 'API rate limit exceeded' }, headers: { 'access-control-allow-origin': '*' } }) },
  { name: 'a malformed tag', reply: (route: Route) => route.fulfill({ json: { tag_name: 'not-a-version' }, headers: { 'access-control-allow-origin': '*' } }) },
  { name: 'a network failure', reply: (route: Route) => route.abort('failed') },
]

function fulfillWanetraRelease(route: Route) {
  return route.fulfill({ json: { tag_name: WANETRA_RELEASE_TAG }, headers: { 'access-control-allow-origin': '*' } })
}

test('wanetra card shows the latest release from the API in English', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.route(WANETRA_RELEASE_URL, fulfillWanetraRelease)

  await page.goto('/')

  const destination = page.getByText(WANETRA_WITH_RELEASE_EN, { exact: true })
  await expect(destination).toBeVisible()
  expect(await destination.evaluate((element) => element.textContent)).toBe(WANETRA_WITH_RELEASE_EN)
  expect(errors.filter((text) => /hydrat|Content Security Policy/i.test(text))).toEqual([])
})

test('wanetra card shows the latest release from the API in Turkish', async ({ page }) => {
  await page.route(WANETRA_RELEASE_URL, fulfillWanetraRelease)

  await page.goto('/tr/')

  await expect(page.getByText(WANETRA_WITH_RELEASE_TR, { exact: true })).toBeVisible()
})

for (const failure of WANETRA_FAILURES) {
  for (const [path, destination] of [['/', WANETRA_DESTINATION_EN], ['/tr/', WANETRA_DESTINATION_TR]] as const) {
    test(`wanetra card keeps a clean sentence without a version on ${failure.name} at ${path}`, async ({ page }) => {
      await page.route(WANETRA_RELEASE_URL, failure.reply)

      await page.goto(path)

      await expect(page.getByText(destination, { exact: true })).toBeVisible()
    })
  }
}

for (const [path, destination, releaseWord, versionPattern] of [
  ['/', WANETRA_DESTINATION_EN, 'latest release', /actively developed[^<]*\d+\.\d+\.\d+/],
  ['/tr/', 'aktif geliştirme', 'son sürüm', /aktif geliştirme[^<]*\d+\.\d+\.\d+/],
] as const) {
  test(`prerendered HTML for ${path} has no Wanetra release`, async ({ request }) => {
    const html = await (await request.get(path)).text()

    expect(html).toContain(destination)
    expect(html).not.toContain(releaseWord)
    expect(html).not.toMatch(versionPattern)
  })
}

for (const width of [1440, 390]) {
  for (const [path, destination, withRelease] of [
    ['/', WANETRA_DESTINATION_EN, WANETRA_WITH_RELEASE_EN],
    ['/tr/', WANETRA_DESTINATION_TR, WANETRA_WITH_RELEASE_TR],
  ] as const) {
    test(`wanetra release text does not move the card actions at ${width}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      const cta = page.locator('#projects h3', { hasText: 'Wanetra' }).locator('..').locator('a').first()

      await page.route(WANETRA_RELEASE_URL, (route) => route.abort('failed'))
      await page.goto(path)
      await expect(page.getByText(destination, { exact: true })).toBeVisible()
      const withoutRelease = await cta.evaluate((element) => element.getBoundingClientRect().top + window.scrollY)

      await page.unroute(WANETRA_RELEASE_URL)
      await page.route(WANETRA_RELEASE_URL, fulfillWanetraRelease)
      await page.reload()
      await expect(page.getByText(withRelease, { exact: true })).toBeVisible()

      expect(await cta.evaluate((element) => element.getBoundingClientRect().top + window.scrollY)).toBe(withoutRelease)
    })
  }
}
