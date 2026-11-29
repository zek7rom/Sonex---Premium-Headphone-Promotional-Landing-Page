import type { CartItem } from '../context/CartContext'
import { PRICE, variants } from '../data/product'
import { readStorage } from './storage'

export const DEMO_SESSION_KEY = 'sonex-demo-session-v1'
export const DEMO_ORDERS_KEY = 'sonex-demo-orders-v1'
export const SAMPLE_PASSWORD = 'SonexDemo!24'
export const demoProfiles = [
  { name: 'Alex Morgan', email: 'alex@example.com', initials: 'AM' },
  { name: 'Jordan Lee', email: 'jordan@example.com', initials: 'JL' },
  { name: 'Sam Rivera', email: 'sam@example.com', initials: 'SR' },
] as const
export type DemoProfile = (typeof demoProfiles)[number]
export type Shipping = 'standard' | 'express'
export const shippingCost = (shipping: Shipping) => shipping === 'express' ? 15 : 0
export type DemoOrder = {
  id: string
  email: DemoProfile['email']
  createdAt: string
  items: CartItem[]
  shipping: Shipping
  total: number
}
export const profileFor = (email: unknown) => demoProfiles.find(profile => profile.email === email) ?? null
export const loadDemoProfile = () => profileFor(readStorage(DEMO_SESSION_KEY))
const object = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object'
export function validOrder(value: unknown): value is DemoOrder {
  if (!object(value) || typeof value.id !== 'string' || !/^SONEX-[a-z0-9-]+$/i.test(value.id) || !profileFor(value.email) ||
    typeof value.createdAt !== 'string' || !Number.isFinite(Date.parse(value.createdAt)) ||
    !['standard', 'express'].includes(String(value.shipping)) || !Array.isArray(value.items) || !value.items.length || value.items.length > variants.length) return false
  const ids = new Set<string>()
  let count = 0
  for (const item of value.items) {
    if (!object(item) || !variants.some(variant => variant.id === item.variantId) || typeof item.quantity !== 'number' ||
      !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99 || ids.has(String(item.variantId))) return false
    ids.add(String(item.variantId))
    count += item.quantity
  }
  return value.total === count * PRICE + shippingCost(value.shipping as Shipping)
}
export function loadDemoOrders(): DemoOrder[] {
  const value = readStorage(DEMO_ORDERS_KEY)
  return Array.isArray(value) ? value.filter(validOrder).slice(0, 50) : []
}
export const displayOrderDate = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value))
