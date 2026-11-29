import { useState } from 'react'
import { Menu, ShoppingBag, UserRound } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useDemo } from '../../context/DemoContext'
import { useStickyHeader } from '../../hooks/useStickyHeader'
import { Logo } from '../ui/Logo'
import { MobileMenu } from './MobileMenu'
import { navigation } from '../../data/navigation'
import { handleSectionLink } from '../../lib/navigation'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { profile, openAccount } = useDemo()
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
              aria-label={profile ? 'Your account, ' + profile.name : 'Sign in to your account'}
              aria-haspopup="dialog"
              onClick={openAccount}
            >
              {profile ? <span className="account-initials">{profile.initials}</span> : <UserRound size={20} />}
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
  </>
}
