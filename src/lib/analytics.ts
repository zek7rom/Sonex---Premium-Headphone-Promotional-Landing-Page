import { readStorage, writeStorage } from './storage'
export type Consent = 'accepted' | 'declined' | null
const CONSENT_KEY = 'audix-analytics-consent'
type Gtag = (...args: unknown[]) => void
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }
let loaded = false
export function getConsent(): Consent {
  const value = readStorage(CONSENT_KEY)
  return value === 'accepted' || value === 'declined' ? value : null
}
export const hasAnalytics = () => /^G-[A-Z0-9]+$/.test(import.meta.env.VITE_GA_MEASUREMENT_ID ?? '')
export function initAnalytics() {
  if (!hasAnalytics() || getConsent() !== 'accepted' || loaded) return
  loaded = true
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID
  window.dataLayer = window.dataLayer || []
  // Google tag requires an Arguments queue rather than a rest-parameter array.
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function () { window.dataLayer!.push(arguments) }
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
  script.dataset.audixAnalytics = 'true'
  document.head.appendChild(script)
  window.gtag('js', new Date())
  window.gtag('config', id, { send_page_view: true })
}
export function setConsent(value: Exclude<Consent, null>) {
  writeStorage(CONSENT_KEY, value)
  if (value === 'accepted') { if (loaded) window.gtag?.('consent', 'update', { analytics_storage: 'granted' }); else initAnalytics() }
  else if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' })
}
export function track(event: string, parameters: Record<string, unknown> = {}) {
  if (getConsent() !== 'accepted' || !hasAnalytics()) return
  initAnalytics()
  window.gtag?.('event', event, { ...parameters, demo_mode: true })
}
