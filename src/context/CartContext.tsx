import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { analyticsItem, CART_KEY, PRICE, variants } from '../data/product'
import type { VariantId } from '../data/product'
import { track } from '../lib/analytics'
import { readStorage, writeStorage } from '../lib/storage'

export type CartItem = { variantId: VariantId; quantity: number }
// eslint-disable-next-line react-refresh/only-export-components
export function restoreCart(): CartItem[] {
  const value = readStorage(CART_KEY)
  if (!Array.isArray(value)) return []
  const result: CartItem[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object' || !variants.some(v => v.id === item.variantId) ||
      !Number.isInteger(item.quantity) || item.quantity < 1) continue
    const existing = result.find(v => v.variantId === item.variantId)
    if (existing) existing.quantity = Math.min(99, existing.quantity + item.quantity)
    else result.push({ variantId: item.variantId, quantity: Math.min(99, item.quantity) })
  }
  return result
}

type CartState = {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  addedVariantId: VariantId | null
  announcement: string
  openCart: () => void
  closeCart: () => void
  closeConfirmation: () => void
  addItem: (id: VariantId) => void
  setQuantity: (id: VariantId, quantity: number) => void
  removeItem: (id: VariantId) => void
  clearCart: () => void
}
const CartContext = createContext<CartState | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(restoreCart)
  const [isOpen, setOpen] = useState(false)
  const [addedVariantId, setAddedVariantId] = useState<VariantId | null>(null)
  const [announcement, setAnnouncement] = useState('')
  useEffect(() => writeStorage(CART_KEY, items), [items])

  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = count * PRICE

  const openCart = useCallback(() => {
    setAddedVariantId(null)
    track('view_cart', {
      currency: 'USD',
      value: total,
      items: items.map(i => analyticsItem(i.variantId, i.quantity)),
    })
    setOpen(true)
  }, [items, total])
  const closeCart = useCallback(() => setOpen(false), [])
  const closeConfirmation = useCallback(() => setAddedVariantId(null), [])
  const clearCart = () => {
    setItems([]); setAddedVariantId(null); setOpen(false)
    setAnnouncement('Your bag is now empty.')
  }

  const addItem = (id: VariantId) => {
    const current = items.find(i => i.variantId === id)
    if ((current?.quantity ?? 0) >= 99) {
      setAnnouncement('Maximum quantity is 99 per color.')
      openCart()
      return
    }
    setItems(prev => prev.some(i => i.variantId === id)
      ? prev.map(i => i.variantId === id ? { ...i, quantity: Math.min(99, i.quantity + 1) } : i)
      : [...prev, { variantId: id, quantity: 1 }])
    const name = variants.find(v => v.id === id)!.name
    setAnnouncement('SONEX One in ' + name + ' added to your bag.')
    track('add_to_cart', { currency: 'USD', value: PRICE, items: [analyticsItem(id)] })
    setOpen(false)
    setAddedVariantId(id)
  }

  const removeItem = (id: VariantId) => {
    const item = items.find(i => i.variantId === id)
    if (!item) return
    track('remove_from_cart', { currency: 'USD', value: PRICE * item.quantity, items: [analyticsItem(id, item.quantity)] })
    setItems(prev => prev.filter(i => i.variantId !== id))
    if (addedVariantId === id) setAddedVariantId(null)
    setAnnouncement('Item removed from your bag.')
  }

  const setQuantity = (id: VariantId, quantity: number) => {
    if (!Number.isFinite(quantity)) return
    if (quantity <= 0) { removeItem(id); return }
    const next = Math.min(99, Math.floor(quantity))
    const previous = items.find(i => i.variantId === id)?.quantity ?? 0
    if (!previous || next === previous) return
    const difference = Math.abs(next - previous)
    track(next > previous ? 'add_to_cart' : 'remove_from_cart', { currency: 'USD', value: PRICE * difference, items: [analyticsItem(id, difference)] })
    setItems(prev => prev.map(i => i.variantId === id ? { ...i, quantity: next } : i))
    setAnnouncement('Quantity updated to ' + next + '.')
  }

  return (
    <CartContext.Provider value={{
      items, count, total, isOpen, addedVariantId, announcement,
      openCart, closeCart, closeConfirmation, addItem, setQuantity, removeItem, clearCart,
    }}>
      {children}
    </CartContext.Provider>
  )
}
// The hook and provider intentionally share their context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
