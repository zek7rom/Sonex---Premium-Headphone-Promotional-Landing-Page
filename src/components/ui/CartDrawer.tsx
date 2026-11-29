import { m, useReducedMotion } from 'motion/react'
import { Minus, Plus, ShoppingBag, Trash2, X, LockKeyhole } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { findVariant, money, PRICE } from '../../data/product'
import { Button, ButtonLink } from './Button'
import { Modal } from './Modal'
import { AssetImage } from './AssetImage'
export default function CartDrawer({ onCheckout }: { onCheckout: () => void }) {
  const { items, count, total, isOpen, closeCart, setQuantity, removeItem } = useCart()
  const reduced = useReducedMotion()
  return <Modal id="cart-dialog" open={isOpen} onClose={closeCart} labelId="cart-title" className="cart-dialog">
    <m.div className="cart-content" initial={false} animate={{ x: isOpen ? 0 : reduced ? 0 : 50, opacity: isOpen ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>
      <div className="dialog-top"><h2 id="cart-title">Your bag <span>({count})</span></h2><button className="icon-button" aria-label="Close shopping bag" onClick={closeCart}><X /></button></div>
      {items.length ? <>
        <p className="cart-intro">A little closer to your next favorite song.</p>
        <div className="cart-items">{items.map(item => { const variant = findVariant(item.variantId); return <article className="cart-item" key={item.variantId}>
          <AssetImage src={variant.image} width={104} height={116} alt={'SONEX One in ' + variant.name} />
          <div className="cart-item-details"><h3>SONEX One</h3><p>{variant.name}</p><strong>{money(PRICE)}</strong>
            <div className="quantity-control"><button className="icon-button" aria-label={'Decrease ' + variant.name + ' quantity'} onClick={() => setQuantity(item.variantId, item.quantity - 1)}><Minus size={16} /></button><output aria-label={variant.name + ' quantity'}>{item.quantity}</output><button className="icon-button" disabled={item.quantity >= 99} aria-label={'Increase ' + variant.name + ' quantity'} onClick={() => setQuantity(item.variantId, item.quantity + 1)}><Plus size={16} /></button></div>
          </div><button className="icon-button remove-button" aria-label={'Remove ' + variant.name + ' from bag'} onClick={() => removeItem(item.variantId)}><Trash2 size={18} /></button>
        </article> })}</div>
        <div className="cart-summary"><div><span>Subtotal</span><strong aria-live="polite">{money(total)}</strong></div><p>Complimentary standard shipping. Express available at checkout.</p><div className="checkout-notice"><LockKeyhole size={18} aria-hidden="true" /><p>Try the complete demo checkout with a fictional account and sample payment. No real charges or deliveries.</p></div><Button className="w-full" onClick={onCheckout}>Check out</Button><Button variant="outline" className="w-full cart-continue" onClick={closeCart}>Continue shopping</Button></div>
      </> : <div className="empty-cart"><ShoppingBag size={46} strokeWidth={1} aria-hidden="true" /><h3>Good sound awaits.</h3><p>Your bag is empty. Find your finish and make it yours.</p><ButtonLink href="#product" onClick={closeCart}>Explore SONEX One</ButtonLink></div>}
    </m.div>
  </Modal>
}
