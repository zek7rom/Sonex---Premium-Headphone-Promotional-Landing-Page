import { Check, LockKeyhole, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { findVariant, money, PRICE } from '../../data/product'
import { AssetImage } from './AssetImage'
import { Button } from './Button'
import { Modal } from './Modal'

export function CartConfirmation({ onCheckout }: { onCheckout: () => void }) {
  const { addedVariantId, count, total, closeConfirmation, openCart } = useCart()
  const variant = addedVariantId ? findVariant(addedVariantId) : null

  return (
    <Modal
      id="cart-confirmation"
      open={variant !== null}
      onClose={closeConfirmation}
      labelId="cart-confirmation-title"
      className="cart-confirmation"
    >
      <div className="confirmation-content">
        <div className="confirmation-header">
          <div className="confirmation-heading">
            <span className="confirmation-check"><Check size={18} strokeWidth={1.8} aria-hidden="true" /></span>
            <h2 id="cart-confirmation-title">Added to your cart</h2>
          </div>
          <button className="icon-button" onClick={closeConfirmation} aria-label="Close cart confirmation">
            <X size={21} />
          </button>
        </div>

        {variant && (
          <div className="confirmation-product">
            <AssetImage
              src={variant.image.replace('.webp', '-640.webp')}
              width={112}
              height={128}
              alt={'SONEX One in ' + variant.name}
            />
            <div className="confirmation-product-details">

              <h3>SONEX One</h3>
              <p>Premium wireless headphones</p>
              <span className="confirmation-color">
                <span style={{ backgroundColor: variant.color }} aria-hidden="true" />
                {variant.name}
              </span>
              <strong>{money(PRICE)}</strong>
            </div>
          </div>
        )}

        <div className="confirmation-subtotal">
          <span>Cart subtotal <span>({count} {count === 1 ? 'item' : 'items'})</span></span>
          <strong>{money(total)}</strong>
        </div>
        <div className="confirmation-actions">
          <Button className="w-full" onClick={openCart}>View cart ({count})</Button>
          <Button
            variant="outline"
            className="w-full confirmation-checkout"
            onClick={onCheckout}
            aria-describedby="confirmation-checkout-note"
          >
            <LockKeyhole size={16} aria-hidden="true" />Check out
          </Button>
          <button className="confirmation-continue" onClick={closeConfirmation}>Continue shopping</button>
        </div>
        <p id="confirmation-checkout-note" className="confirmation-note">
          Portfolio demo · Try checkout. No real charges.
        </p>
      </div>
    </Modal>
  )
}
