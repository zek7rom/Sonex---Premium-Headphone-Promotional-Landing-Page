import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
afterEach(() => { cleanup(); localStorage.clear(); vi.unstubAllEnvs(); vi.restoreAllMocks() })
Object.defineProperty(window, 'matchMedia', { writable: true, value: vi.fn().mockImplementation((query: string) => ({
  matches: query.includes('prefers-reduced-motion'), media: query, onchange: null,
  addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
})) })
class MockObserver { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }
vi.stubGlobal('IntersectionObserver', MockObserver)
Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { value: function () { this.setAttribute('open', '') }, configurable: true })
Object.defineProperty(HTMLDialogElement.prototype, 'close', { value: function () { this.removeAttribute('open') }, configurable: true })
Element.prototype.scrollIntoView = vi.fn()

window.scrollTo = vi.fn()
