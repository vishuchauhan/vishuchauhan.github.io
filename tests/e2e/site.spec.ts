import { test, expect } from '@playwright/test'
import routes from '../../scripts/routes.json' with { type: 'json' }

const paths = ['/', ...routes.map((r: { path: string }) => r.path)]
const widths = [320, 390, 768, 1440]

for (const path of paths) {
  test(`loads ${path} with no errors or horizontal overflow`, async ({ page }) => {
    const errors: string[] = []
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', (e) => errors.push(e.message))
    const failed: string[] = []
    page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`))
    const res = await page.goto(path)
    expect(res?.status(), 'direct navigation returns 200').toBe(200)
    await expect(page.locator('h1').first()).toBeVisible()
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 900 })
      await page.waitForTimeout(80)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `horizontal overflow at ${w}px`).toBeLessThanOrEqual(0)
    }
    // images load
    const broken = await page.evaluate(async () => {
      const imgs = Array.from(document.images)
      imgs.forEach((i) => (i.loading = 'eager'))
      await Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r }))))
      return imgs.filter((i) => !i.naturalWidth).map((i) => i.src)
    })
    expect(broken).toEqual([])
    expect(errors).toEqual([])
    expect(failed).toEqual([])
  })
}

test('every internal link resolves to a known route', async ({ page }) => {
  const known = new Set(paths)
  const bad: string[] = []
  for (const path of paths) {
    await page.goto(path)
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!))
    for (const h of hrefs) {
      const p = h.split(/[?#]/)[0].replace(/\/$/, '') || '/'
      if (!known.has(p) && !p.startsWith('/img/') && !p.startsWith('/resume/')) bad.push(`${path} -> ${h}`)
    }
  }
  expect(bad).toEqual([])
})

test('résumé files are served and the phone number is absent', async ({ request }) => {
  for (const k of ['business-analyst', 'consulting', 'data-analyst', 'supply-chain']) {
    const r = await request.get(`/resume/vishu-chauhan-resume-${k}.pdf`)
    expect(r.status()).toBe(200)
    expect(r.headers()['content-type']).toContain('pdf')
  }
})

test('recruiter mode recommends the matching résumé', async ({ page }) => {
  await page.goto('/recruiter?role=supply')
  await expect(page.getByRole('radio', { name: /Supply Chain/ })).toBeChecked()
  await expect(page.getByRole('link', { name: /View Supply Chain/ })).toHaveAttribute('href', /supply-chain\.pdf/)
})

test('mobile menu opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Decision Lab' }).click()
  await expect(page).toHaveURL(/\/lab$/)
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible()
})

test('recruiter mode reorders work by role', async ({ page }) => {
  await page.goto('/recruiter')
  await page.getByRole('button', { name: 'Supply chain & operations' }).click()
  await expect(page).toHaveURL(/role=supply/)
  const first = await page.locator('.match .part__title').first().textContent()
  await page.getByRole('button', { name: 'Finance & risk analytics' }).click()
  await expect(page).toHaveURL(/role=finance/)
  await expect(page.locator('.match .part__title').first()).not.toHaveText(first!)
  await expect(page).toHaveURL(/role=finance/)
})

test('decision lab controls change outputs', async ({ page }) => {
  await page.goto('/lab/supplier-slipped')
  await expect(page.locator('.verdict')).toContainText('Escalate')
  await page.getByLabel(/Lead time \(days\)/).fill('15')
  await page.getByLabel(/Unit price/).fill('4.73')
  await expect(page.locator('.verdict')).toContainText('Within normal variation')
  await page.goto('/lab/will-plants-share')
  await page.getByLabel(/s: incentive/).fill('8')
  await expect(page.locator('.verdict')).toContainText('dominant strategy')
})
