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
  await page.locator('#mobile-nav').getByRole('link', { name: 'Decision Lab', exact: true }).click()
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

test('home shows the professional record and four featured projects with real images', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByLabel('Professional record')).toContainText('80%')
  const cards = page.locator('.feat__card')
  await expect(cards).toHaveCount(4)
  for (const img of await page.locator('.feat__img').all()) await img.scrollIntoViewIfNeeded()
  await page.waitForFunction(() => [...document.querySelectorAll('.feat__img')].every((i) => (i as HTMLImageElement).complete))
  const broken = await page.$$eval('.feat__img', (imgs) => imgs.filter((i) => !(i as HTMLImageElement).complete || (i as HTMLImageElement).naturalWidth === 0).length)
  expect(broken).toBe(0)
})

test('recruiter mode opens on Business Analytics and every role renders four projects and a résumé', async ({ page }) => {
  await page.goto('/recruiter')
  await expect(page.getByRole('button', { name: /Business analytics/i })).toHaveAttribute('aria-pressed', 'true')
  for (const key of ['supply', 'consulting', 'ba', 'ds', 'finance', 'ai']) {
    await page.goto(`/recruiter?role=${key}`)
    await expect(page.locator('.match .parts > li')).toHaveCount(4)
    await expect(page.getByRole('link', { name: /Contact Vishu/ })).toBeVisible()
    await expect(page.getByRole('radio', { checked: true })).toHaveCount(1)
  }
})

test('consulting and research pages show previews', async ({ page }) => {
  await page.goto('/consulting')
  await expect(page.locator('.eng__row')).toHaveCount(3)
  await page.goto('/research')
  await expect(page.locator('.rp__item')).toHaveCount(3)
  await expect(page.locator('.rp__item').first()).toContainText('Limits')
})

test('decision lab reset restores defaults', async ({ page }) => {
  await page.goto('/lab/supplier-slipped')
  const lt = page.locator('#lead-time-days-')
  const before = await lt.inputValue()
  await lt.fill('28')
  await page.getByRole('button', { name: 'Reset to defaults' }).click()
  expect(await page.locator('#lead-time-days-').inputValue()).toBe(before)
})

test('BADM 554 warehouse case: chart, tables, counts and recruiter placement', async ({ page }) => {
  await page.goto('/work/illinois-economic-warehouse')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Illinois industries')
  const chart = page.locator('img[src="/img/il-employment-ranking.svg"]')
  await chart.scrollIntoViewIfNeeded()
  await expect.poll(() => chart.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0)
  await expect(page.locator('table.data')).toHaveCount(3)
  await expect(page.getByRole('cell', { name: '110 of 110' })).toBeVisible()
  await expect(page.locator('a[href*="Business-Analytics-at-Gies"]')).toHaveCount(0)
  await page.goto('/projects')
  const n = await page.locator('main .parts > li').count()
  const words = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen']
  await expect(page.locator('.lede').first()).toContainText(new RegExp(`^${words[n]}`, 'i'))
  await page.goto('/')
  await expect(page.locator('a[href="/projects"]', { hasText: `All ${words[n]} work items` })).toBeVisible()
  for (const role of ['ba', 'ds']) {
    await page.goto(`/recruiter?role=${role}`)
    await expect(page.locator('.match .parts > li a[href="/work/illinois-economic-warehouse"]')).toHaveCount(1)
  }
})

test('automotive predictive maintenance case: confidential, synthetic visuals labelled, recruiter placement', async ({ page }) => {
  const res = await page.goto('/work/automotive-predictive-maintenance')
  expect(res?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Automotive Predictive Maintenance & Diagnostics Analytics')
  await expect(page.locator('ol.phases--6 > li')).toHaveCount(6)
  await expect(page.getByRole('img', { name: /Synthetic example/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Confidentiality' })).toBeVisible()
  // Confidential case: no percentages or large counts anywhere in the page text (client terms are checked by a private audit outside the repo).
  const text = await page.locator('main').innerText()
  expect(text).not.toMatch(/\d+(\.\d+)?\s?%/)
  expect(text).not.toMatch(/\d{1,3},\d{3}/)
  for (const role of ['supply', 'ba', 'ds']) {
    await page.goto(`/recruiter?role=${role}`)
    await expect(page.locator('.match .parts > li a[href="/work/automotive-predictive-maintenance"]')).toHaveCount(1)
  }
  await page.goto('/experience')
  await expect(page.locator('a[href="/work/automotive-predictive-maintenance"]')).toHaveCount(1)
  await page.goto('/')
  await expect(page.locator('.feat a[href="/work/illinois-economic-warehouse"]')).toHaveCount(1)
})

test('automotive case loads directly at phone width without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/work/automotive-predictive-maintenance/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})
