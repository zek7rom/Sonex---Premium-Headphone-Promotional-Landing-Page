import { expect, test } from '@playwright/test'

for (const profile of [
  { name: 'desktop', width: 1440, motion: 'no-preference' as const },
  { name: 'mobile', width: 375, motion: 'no-preference' as const },
  { name: 'desktop with reduced motion', width: 1440, motion: 'reduce' as const },
]) {
  test('portfolio header fade and downward slide on ' + profile.name, async ({ page }) => {
    await page.setViewportSize({ width: profile.width, height: 900 })
    await page.emulateMedia({ reducedMotion: profile.motion })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)

    const original = page.locator('.site-header--original')
    const sticky = page.locator('.site-header--sticky')
    await expect(original).toHaveAttribute('aria-hidden', 'false')
    await expect(sticky).toHaveAttribute('inert', '')
    await expect(sticky).toHaveCSS('visibility', 'hidden')
    const originalBox = (await original.boundingBox())!
    expect(originalBox.width).toBeLessThan(profile.width)

    const frames = await page.evaluate(() => new Promise<{ opacity: number; y: number }[]>(resolve => {
      const original = document.querySelector<HTMLElement>('.site-header--original')!
      const sticky = document.querySelector<HTMLElement>('.site-header--sticky')!
      const values: { opacity: number; y: number }[] = []
      const started = performance.now()
      window.scrollTo({ top: original.offsetTop + original.offsetHeight + 16, behavior: 'instant' })
      function sample(time: number) {
        const style = getComputedStyle(sticky)
        values.push({ opacity: Number(style.opacity), y: new DOMMatrixReadOnly(style.transform).m42 })
        if (time - started < 750) requestAnimationFrame(sample)
        else resolve(values)
      }
      requestAnimationFrame(sample)
    }))

    expect(frames.some(frame => frame.opacity > 0 && frame.opacity < 1)).toBe(true)
    expect(new Set(frames.map(frame => Math.round(frame.y))).size).toBeGreaterThan(4)
    expect(frames.at(-1)!.y).toBeCloseTo(0, 1)
    expect(frames.at(-1)!.opacity).toBe(1)
    await expect(sticky).toHaveClass(/is-visible/)
    await expect(sticky).not.toHaveAttribute('inert')
    await expect(original).toHaveAttribute('inert', '')
    const box = (await sticky.boundingBox())!
    expect(box.x).toBe(0)
    expect(box.y).toBe(0)
    expect(box.width).toBe(profile.width)
    await expect(page.getByRole('banner')).toHaveCount(1)
    await page.screenshot({ path: 'qa/screenshots/header-expanded-' + profile.width + '-' + profile.motion + '.png' })

    // Small scroll changes near the original threshold must not toggle the bar.
    const threshold = originalBox.y + originalBox.height
    await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), threshold - 4)
    await expect(sticky).toHaveClass(/is-visible/)

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await expect(sticky).toHaveCSS('visibility', 'hidden')
    await expect(original).toHaveCSS('opacity', '1')
    await expect(original).not.toHaveAttribute('inert')
    await expect(sticky).toHaveAttribute('inert', '')
  })
}

test('expanded mobile header keeps menu and cart accessible', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }))
  const sticky = page.locator('.site-header--sticky')
  await expect(sticky).toHaveClass(/is-visible/)
  await expect(sticky).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)')

  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('dialog', { name: 'Explore SONEX' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(sticky.getByRole('button', { name: 'Open navigation' })).toBeFocused()

  await page.getByRole('button', { name: 'Bag 0 items. Open shopping bag' }).click()
  await expect(page.getByRole('dialog', { name: /Your bag/ })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(sticky.getByRole('button', { name: 'Bag 0 items. Open shopping bag' })).toBeFocused()
})
