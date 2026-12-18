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
