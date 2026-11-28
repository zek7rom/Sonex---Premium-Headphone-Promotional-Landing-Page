import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { navigation } from '../../data/navigation'
import { handleSectionLink, scrollToSection } from '../../lib/navigation'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pendingSection = useRef<string | null>(null)

  useEffect(() => {
    if (open || !pendingSection.current) return
    // The dialog has closed and released the page's scroll lock before navigating.
    const href = pendingSection.current
    pendingSection.current = null
    scrollToSection(href)
  }, [open])

  const navigateAfterClosing = (href: string) => {
    pendingSection.current = href
    onClose()
  }

  return <Modal id="mobile-menu" open={open} onClose={onClose} labelId="mobile-menu-title" className="mobile-menu">
    <div className="dialog-top"><h2 id="mobile-menu-title">Explore SONEX</h2><button className="icon-button" onClick={onClose} aria-label="Close navigation"><X /></button></div>
    <nav aria-label="Mobile navigation">{navigation.map(link => <a key={link.href} href={link.href} onClick={event => handleSectionLink(event, navigateAfterClosing)}>{link.label}</a>)}</nav>
    <a className="button button-dark" href="#product" onClick={event => handleSectionLink(event, navigateAfterClosing)}>Discover SONEX One</a>
    <p className="small muted">A little closer to the music.</p>
  </Modal>
}
