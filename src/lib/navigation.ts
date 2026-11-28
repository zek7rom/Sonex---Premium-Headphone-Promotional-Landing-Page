import type { MouseEvent } from 'react'

let cancelActiveScroll: (() => void) | undefined

function animateScroll(getTargetY: () => number) {
  cancelActiveScroll?.()

  const start = window.scrollY
  const distance = getTargetY() - start
  if (Math.abs(distance) < 1) return

  // Match the portfolio's distance-based timing and cubic ease-in-out.
  const duration = Math.min(1000, Math.max(500, Math.abs(distance) * 0.18))
  let frameId = 0
  let previousTime: number | undefined
  let elapsed = 0

  const cancel = () => {
    cancelAnimationFrame(frameId)
    window.removeEventListener('wheel', cancel)
    window.removeEventListener('touchstart', cancel)
    window.removeEventListener('pointerdown', cancel)
    window.removeEventListener('keydown', onKeyDown)
    if (cancelActiveScroll === cancel) cancelActiveScroll = undefined
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape', 'Tab'].includes(event.key)) cancel()
  }
  const frame = (time: number) => {
    // A busy render must not skip most of the requested animation.
    if (previousTime !== undefined) elapsed += Math.min(time - previousTime, 32)
    previousTime = time
    const progress = Math.min(elapsed / duration, 1)
    const eased = progress < 0.5
      ? 4 * progress ** 3
      : 1 - (-2 * progress + 2) ** 3 / 2

    // Explicit frame updates match the portfolio even if native motion is disabled.
    // Re-measure the destination so image/font loading cannot leave it misaligned.
    window.scrollTo({ top: start + (getTargetY() - start) * eased, behavior: 'instant' })
    if (progress < 1) frameId = requestAnimationFrame(frame)
    else cancel()
  }

  cancelActiveScroll = cancel
  window.addEventListener('wheel', cancel, { passive: true })
  window.addEventListener('touchstart', cancel, { passive: true })
  window.addEventListener('pointerdown', cancel, { passive: true })
  window.addEventListener('keydown', onKeyDown)
  frameId = requestAnimationFrame(frame)
}

export function scrollToSection(href: string) {
  const section = document.getElementById(href.slice(1))
  if (!section) return

  cancelActiveScroll?.()
  if (window.location.hash !== href) {
    window.history.pushState(window.history.state, '', href)
  }

  const getTargetY = () => {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    return Math.max(0, Math.min(section.getBoundingClientRect().top + window.scrollY - offset, maxScroll))
  }

  const heading = section.querySelector<HTMLElement>('h1, h2') ?? section
  if (!heading.hasAttribute('tabindex')) {
    heading.setAttribute('tabindex', '-1')
    heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true })
  }
  heading.focus({ preventScroll: true })

  animateScroll(getTargetY)
}

export function handleSectionLink(
  event: MouseEvent<HTMLAnchorElement>,
  navigate: (href: string) => void = scrollToSection,
) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (event.currentTarget.target && event.currentTarget.target !== '_self') return

  const href = event.currentTarget.getAttribute('href')
  if (!href?.startsWith('#') || !document.getElementById(href.slice(1))) return

  event.preventDefault()
  navigate(href)
}
