import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

declare global {
  interface Window { audixScrollSamples: number[] }
}

const links = [
  { label: 'About', target: '#about' },
  { label: 'Features', target: '#features' },
  { label: 'Technology', target: '#technology' },
  { label: 'Reviews', target: '#reviews' },
  { label: 'FAQ', target: '#faq' },
]

async function recordScroll(page: Page) {
  await page.addInitScript(() => {
    window.audixScrollSamples = []
    window.addEventListener('scroll', () => window.audixScrollSamples.push(window.scrollY), { passive: true })
  })
}

async function resetScrollSamples(page: Page) {
  await page.evaluate(() => { window.audixScrollSamples = [window.scrollY] })
}

async function expectAnimated(page: Page) {
  const positions = await page.evaluate(() => [...new Set(window.audixScrollSamples.map(Math.round))])
  // An instant jump has only the start/end positions. Check actual intermediate movement.
  expect(positions.length).toBeGreaterThan(4)
}

async function expectDestination(page: Page, target: string) {
  await expect(page).toHaveURL(new RegExp(target + '$'))
  const section = page.locator(target)
  const offset = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop))
  await expect.poll(async () => Math.abs(await section.evaluate(node => node.getBoundingClientRect().top) - offset)).toBeLessThan(1)
  await expect(section.getByRole('heading').first()).toBeFocused()
}

test('desktop navigation animates through intermediate positions for every link and repeat click', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await recordScroll(page)
  await page.goto('/')

  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  for (const link of links) {
    await resetScrollSamples(page)
    await nav.getByRole('link', { name: link.label, exact: true }).click()
    await expectDestination(page, link.target)
    await expectAnimated(page)
  }

  await nav.getByRole('link', { name: 'About', exact: true }).click()
  await expectDestination(page, '#about')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await nav.getByRole('link', { name: 'About', exact: true }).focus()
  await resetScrollSamples(page)
  await page.keyboard.press('Enter')
  await expectDestination(page, '#about')
  await expectAnimated(page)
})

test('mobile navigation closes before animating through intermediate scroll positions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 375, height: 812 })
  await recordScroll(page)
  await page.goto('/')

  for (const link of links) {
    await page.getByRole('button', { name: 'Open navigation' }).click()
    const menu = page.getByRole('dialog', { name: 'Explore SONEX' })
    await resetScrollSamples(page)
    await menu.getByRole('link', { name: link.label, exact: true }).click()
    await expect(menu).not.toBeVisible()
    await expectDestination(page, link.target)
    await expectAnimated(page)
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
  }
})

test('navigation matches portfolio animation even when native motion is reduced', async ({ page }) => {
  await recordScroll(page)
  await page.goto('/')
  await resetScrollSamples(page)
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Technology', exact: true }).click()
  await expectDestination(page, '#technology')
  await expectAnimated(page)
})

test('a new navigation click replaces an unfinished scroll animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await nav.getByRole('link', { name: 'FAQ', exact: true }).click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(50)
  await nav.getByRole('link', { name: 'About', exact: true }).click()
  await expectDestination(page, '#about')
})


test('navigation keeps the destination aligned when layout changes during scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'FAQ', exact: true }).click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(50)
  await page.evaluate(() => { document.getElementById('reviews')!.style.marginTop = '160px' })
  await expectDestination(page, '#faq')
})
