import { beforeEach, describe, expect, it, vi } from 'vitest'
describe('optional consent-based analytics', () => {
  beforeEach(() => {
    vi.resetModules()
    document.querySelectorAll('script[data-audix-analytics]').forEach(script => script.remove())
    delete window.gtag; delete window.dataLayer
  })
  it('loads no script without a measurement ID', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', '')
    const analytics = await import('../lib/analytics')
    analytics.setConsent('accepted'); analytics.track('add_to_cart')
    expect(document.querySelector('script[data-audix-analytics]')).toBeNull()
  })
  it('does not load a configured script before consent or after decline', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-DEMO123')
    const analytics = await import('../lib/analytics')
    analytics.initAnalytics()
    expect(document.querySelector('script[data-audix-analytics]')).toBeNull()
    analytics.setConsent('declined'); analytics.track('view_item')
    expect(window.dataLayer).toBeUndefined()
  })
  it('loads once after acceptance and blocks events after withdrawal', async () => {
    vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-DEMO123')
    const analytics = await import('../lib/analytics')
    analytics.setConsent('accepted'); analytics.initAnalytics()
    expect(document.querySelectorAll('script[data-audix-analytics]')).toHaveLength(1)
    analytics.track('newsletter_submit', { submission_type: 'validated_demo', subscription_confirmed: false })
    expect(window.dataLayer?.length).toBe(4)
    analytics.setConsent('declined')
    const count = window.dataLayer!.length
    analytics.track('add_to_cart')
    expect(window.dataLayer!.length).toBe(count)
  })
})
