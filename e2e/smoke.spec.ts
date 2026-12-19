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
  await expect(page).toHaveURL(/#\/case-study\/backup-platform$/)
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

test('terminal output follows the language toggle', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const input = page.locator('#terminal-input')
  const log = page.getByRole('log')

  await input.fill('whoami')
  await input.press('Enter')
  await expect(log).toContainText('Junior Full-Stack Developer')

  await page.getByRole('button', { name: /Türkçeye geç/ }).click()
  await expect(log).toContainText('Junior Full-Stack Geliştirici')

  await input.fill('help')
  await input.press('Enter')
  await expect(log).toContainText('komutları listele')
})

test('case study opens directly from its hash', async ({ page }) => {
  await page.goto('/#/case-study/backup-platform')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Backup Platform')
})
