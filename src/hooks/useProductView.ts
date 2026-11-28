import { useEffect, useRef } from 'react'
import { analyticsItem, PRICE } from '../data/product'
import { track } from '../lib/analytics'
export function useProductView() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        track('view_item', { currency: 'USD', value: PRICE, items: [analyticsItem('black')] })
        observer.disconnect()
      }
    }, { threshold: 0.3 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return ref
}
