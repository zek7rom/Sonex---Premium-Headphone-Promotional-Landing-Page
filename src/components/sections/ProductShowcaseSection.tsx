import { useState } from 'react'
import { Check, Headphones, Package, ShieldCheck } from 'lucide-react'
import { analyticsItem, findVariant, money, PRICE } from '../../data/product'
import type { VariantId } from '../../data/product'
import { track } from '../../lib/analytics'
import { useCart } from '../../context/CartContext'
import { useProductView } from '../../hooks/useProductView'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { ColorSelector } from '../ui/ColorSelector'
import { ProductGallery } from '../ui/ProductGallery'
import { Button } from '../ui/Button'
export function ProductShowcaseSection() {
  const [selected, setSelected] = useState<VariantId>('black')
  const { addItem } = useCart()
  const sectionRef = useProductView()
  const variant = findVariant(selected)
  const select = (id: VariantId) => { setSelected(id); track('select_item', { item_list_id: 'audix-finishes', items: [analyticsItem(id)] }) }
  return <section id="product" className="section product-section container" ref={sectionRef}><Reveal><SectionHeading eyebrow="EXPLORE THE DETAILS" title="A Closer Look at SONEX" description="Premium craftsmanship, refined design, and exceptional sound in every detail." /></Reveal>
    <div className="product-grid"><ProductGallery variant={variant} />
      <div className="product-details"><span className="product-kicker"><span className="tiny-dot" /> YOUR EVERYDAY, ELEVATED</span><h3>SONEX One</h3><p className="product-subtitle">Premium wireless headphones</p><p className="product-description">Your own space, wherever you are. Discover a richer connection to your music, wrapped in a design that feels as good as it sounds.</p>
        <ColorSelector selected={selected} onChange={select} />
        <ul className="product-highlights">{['Immersive sound with active noise cancellation', 'Up to 40 hours of wireless listening', 'Lightweight design. All-day comfort.'].map(text => <li key={text}><Check size={17} aria-hidden="true" />{text}</li>)}</ul>
        <div className="purchase-row"><div><span className="product-price">{money(PRICE)}</span><span className="small muted">USD · concept price</span></div><span className="product-price-note">Made for your<br />everyday soundtrack.</span></div>
        <Button id="purchase-button" className="w-full add-to-bag" onClick={() => addItem(selected)}><Headphones size={19} aria-hidden="true" />Add to Cart</Button>
        <div className="purchase-assurances"><span><Package size={16} aria-hidden="true" />Thoughtfully packaged</span><span><ShieldCheck size={16} aria-hidden="true" />Portfolio demonstration</span></div>
      </div>
    </div>
  </section>
}
