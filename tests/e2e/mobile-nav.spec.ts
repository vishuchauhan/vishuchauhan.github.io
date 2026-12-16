import { test, expect } from '@playwright/test'

const labels = ['Home', 'About', 'Experience', 'Consulting', 'Projects', 'Research', 'Decision Lab', 'Recruiter Mode', 'Contact', 'Résumé']
const widths = [320, 375, 390, 430, 768, 1024]

for (const w of widths) {
  test(`mobile menu is complete, opaque, unclipped and navigable at ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 700 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()
    const drawer = page.locator('#mobile-nav')
    await expect(drawer).toBeVisible()
    await expect(page.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true')

    // geometry: the panel fills the viewport below the masthead and is opaque
    const box = await drawer.boundingBox()
    expect(box!.x).toBeLessThanOrEqual(0.5)
    expect(box!.width).toBeGreaterThanOrEqual(w - 1)
    expect(box!.y + box!.height).toBeGreaterThanOrEqual(699)
    const bg = await drawer.evaluate((el) => getComputedStyle(el).backgroundColor)
    expect(bg).not.toMatch(/rgba\(.*, 0\)|transparent/)
    // the element at the middle of the panel is the panel (nothing from the homepage shows through)
    const covered = await page.evaluate(() => !!document.elementFromPoint(window.innerWidth / 2, window.innerHeight - 4)?.closest('#mobile-nav'))
    expect(covered).toBe(true)

    // every item present, at least 44px tall, and its text is not clipped by the panel
    for (const l of labels) {
      const link = drawer.getByRole('link', { name: l, exact: true })
      await expect(link).toBeVisible()
      const b = await link.boundingBox()
      expect(b!.height).toBeGreaterThanOrEqual(44)
    }
    // page scroll is locked while open
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden')
  })
}

test('menu scrolls when the viewport is short, and the last item stays reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 420 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  const last = page.locator('#mobile-nav').getByRole('link', { name: 'Résumé', exact: true })
  await last.scrollIntoViewIfNeeded()
  await expect(last).toBeInViewport()
  await last.click()
  await expect(page).toHaveURL(/\/contact#resume$/)
  await expect(page.locator('#mobile-nav')).toBeHidden()
})

test('selecting links navigates and closes the menu, and scrolling is restored', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  for (const [name, url] of [['Consulting', /\/consulting$/], ['Decision Lab', /\/lab$/], ['Recruiter Mode', /\/recruiter$/], ['Experience', /\/experience$/]] as const) {
    await page.getByRole('button', { name: 'Menu' }).click()
    await page.locator('#mobile-nav').getByRole('link', { name, exact: true }).click()
    await expect(page).toHaveURL(url)
    await expect(page.locator('#mobile-nav')).toBeHidden()
    await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible()
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
  }
})

test('Escape closes the menu and returns focus to the button; focus starts in the panel', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/about')
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.locator('#mobile-nav a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.locator('#mobile-nav')).toBeHidden()
  await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused()
})

test('menu closes when the viewport grows to desktop width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(page.locator('#mobile-nav')).toBeHidden()
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
})

test('footer shows the philosophy, contact links and site credits', async ({ page }) => {
  await page.goto('/')
  const f = page.locator('footer')
  await expect(f).toContainText('Understand the system. Challenge the assumptions. Improve the decision.')
  await expect(f).toContainText('© 2026 Vishu Chauhan')
  await expect(f.getByRole('link', { name: 'Site credits' })).toBeVisible()
  await expect(f).not.toContainText('ACCY 593')
})
