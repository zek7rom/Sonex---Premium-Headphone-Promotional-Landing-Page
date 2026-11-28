import { useEffect, useRef, useState } from 'react'

export function useStickyHeader() {
  const originalRef = useRef<HTMLElement>(null)
  const expandedRef = useRef(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let frameId = 0

    const update = () => {
      frameId = 0
      const original = originalRef.current
      if (!original) return

      // Match the portfolio: reveal only after the original bar has scrolled past.
      const threshold = original.offsetTop + original.offsetHeight
      if (threshold <= 0) return
      const next = expandedRef.current
        ? window.scrollY > threshold - 8
        : window.scrollY >= threshold

      // The eight-pixel dead band prevents flicker around the hand-off point.
      if (next !== expandedRef.current) {
        expandedRef.current = next
        setExpanded(next)
      }
    }

    const scheduleUpdate = () => {
      if (!frameId) frameId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return { originalRef, expanded }
}
