import { test, expect, type Locator } from '@playwright/test'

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
