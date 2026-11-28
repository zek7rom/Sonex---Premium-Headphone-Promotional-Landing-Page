import { useState } from 'react'
import { Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useStickyHeader } from '../../hooks/useStickyHeader'
import { Logo } from '../ui/Logo'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { MobileMenu } from './MobileMenu'
import { navigation } from '../../data/navigation'
import { handleSectionLink } from '../../lib/navigation'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const { originalRef, expanded } = useStickyHeader()
  const { count, openCart } = useCart()

  const renderNavigation = (sticky: boolean) => {
    const inactive = sticky ? !expanded : expanded
    return (
      <header
        ref={sticky ? undefined : originalRef}
        className={sticky
          ? 'site-header site-header--sticky' + (expanded ? ' is-visible' : '')
          : 'site-header site-header--original'}
        aria-hidden={inactive}
        inert={inactive}
      >
        <div className={'nav-inner' + (sticky ? ' container' : '')}>
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(link => (
              <a key={link.href} href={link.href} onClick={handleSectionLink}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button account-button"
              aria-label="Account information"
              onClick={() => setAccountOpen(true)}
            >
              <UserRound size={20} />
            </button>
            <button
              className="cart-trigger"
              aria-label={'Bag ' + count + ' items. Open shopping bag'}
              aria-haspopup="dialog"
              onClick={openCart}
            >
              <ShoppingBag size={19} aria-hidden="true" />
              <span className="bag-label">Bag</span>
              <span className="cart-count">{count}</span>
            </button>
            <button
              className="icon-button menu-trigger"
              aria-label="Open navigation"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
    )
  }

  return <>
    {renderNavigation(false)}
    {renderNavigation(true)}
    <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    <Modal id="account" open={accountOpen} onClose={() => setAccountOpen(false)} labelId="account-title" className="info-dialog">
      <div className="dialog-top"><h2 id="account-title">Welcome to SONEX.</h2><button className="icon-button" onClick={() => setAccountOpen(false)} aria-label="Close account information"><X /></button></div>
      <p>This is a portfolio demonstration. Explore every detail and try the shopping bag. Accounts and sign-in are not connected.</p>
      <Button onClick={() => setAccountOpen(false)}>Keep exploring</Button>
    </Modal>
  </>
}
