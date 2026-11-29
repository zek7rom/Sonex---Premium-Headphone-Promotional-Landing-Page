import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useCart } from './CartContext'
import { DEMO_ORDERS_KEY, DEMO_SESSION_KEY, loadDemoOrders, loadDemoProfile, profileFor, shippingCost, type DemoOrder, type DemoProfile, type Shipping } from '../lib/demo'
import { writeStorage } from '../lib/storage'
import { track } from '../lib/analytics'

export type DemoPanel = 'login' | 'signup' | 'forgot' | 'reset' | 'account' | 'checkout'
type DemoState = {
  profile: DemoProfile | null
  orders: DemoOrder[]
  panel: DemoPanel | null
  checkoutPending: boolean
  openAccount: () => void
  beginCheckout: () => void
  closeDemo: () => void
  showPanel: (panel: DemoPanel) => void
  signIn: (email: string) => void
  signOut: () => void
  resetDemo: () => void
  placeOrder: (shipping: Shipping) => DemoOrder | null
}
const Context = createContext<DemoState | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const cart = useCart()
  const [profile, setProfile] = useState(loadDemoProfile)
  const [orders, setOrders] = useState(loadDemoOrders)
  const [panel, setPanel] = useState<DemoPanel | null>(null)
  const [checkoutPending, setCheckoutPending] = useState(false)
  useEffect(() => writeStorage(DEMO_SESSION_KEY, profile?.email ?? null), [profile])
  useEffect(() => writeStorage(DEMO_ORDERS_KEY, orders), [orders])

  function closeDemo() { setPanel(null); setCheckoutPending(false) }
  function openAccount() {
    cart.closeCart(); cart.closeConfirmation()
    setCheckoutPending(false)
    setPanel(profile ? 'account' : 'login')
  }
  function beginCheckout() {
    if (!cart.count) { cart.openCart(); return }
    cart.closeCart(); cart.closeConfirmation()
    setCheckoutPending(true)
    setPanel(profile ? 'checkout' : 'login')
    track('demo_checkout_started', { currency: 'USD', value: cart.total })
  }
  function signIn(email: string) {
    const next = profileFor(email)
    if (!next) return
    setProfile(next)
    track(panel === 'signup' ? 'demo_signup_completed' : 'demo_login_completed')
    setPanel(checkoutPending && cart.count ? 'checkout' : 'account')
  }
  function signOut() {
    setProfile(null); setCheckoutPending(false); setPanel('login')
  }
  function resetDemo() {
    setProfile(null); setOrders([]); cart.clearCart(); closeDemo()
  }
  function placeOrder(shipping: Shipping) {
    if (!profile || !cart.count || !['standard', 'express'].includes(shipping)) return null
    const order: DemoOrder = {
      id: 'SONEX-' + crypto.randomUUID(), email: profile.email, createdAt: new Date().toISOString(),
      items: cart.items.map(item => ({ ...item })), shipping, total: cart.total + shippingCost(shipping),
    }
    setOrders(current => [order, ...current].slice(0, 50))
    cart.clearCart()
    setCheckoutPending(false)
    track('demo_checkout_completed', { currency: 'USD', value: order.total, amount_charged: 0 })
    return order
  }
  return <Context.Provider value={{ profile, orders, panel, checkoutPending, openAccount, beginCheckout, closeDemo, showPanel: setPanel, signIn, signOut, resetDemo, placeOrder }}>{children}</Context.Provider>
}
// eslint-disable-next-line react-refresh/only-export-components
export function useDemo() {
  const value = useContext(Context)
  if (!value) throw new Error('useDemo must be used inside DemoProvider')
  return value
}
