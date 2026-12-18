import { test, expect, type Locator } from '@playwright/test'

const SECTION_IDS = ['hero', 'about', 'experience', 'projects', 'skills', 'contact']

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

async function expectContentVisible(section: Locator): Promise<void> {
  const heading = section.locator('h1, h2').first()
  const firstItem = section.locator('h3, p, li, a').first()

  await expect(heading).toBeVisible()
  await expect(firstItem).toBeVisible()
  await expect.poll(() => effectiveOpacity(heading)).toBeGreaterThan(0.99)
  await expect.poll(() => effectiveOpacity(firstItem)).toBeGreaterThan(0.99)
}

for (const viewport of VIEWPORTS) {
  test(`every section heading and first item stay visible at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')

    for (const id of SECTION_IDS) {
      const section = page.locator(`#${id}`)
      await section.scrollIntoViewIfNeeded()
      await expectContentVisible(section)
    }

    await page.evaluate(() => window.scrollTo(0, 0))

    for (const id of SECTION_IDS) {
      const heading = page.locator(`#${id}`).locator('h1, h2').first()
      await expect.poll(() => effectiveOpacity(heading)).toBeGreaterThan(0.99)
    }
  })
}
