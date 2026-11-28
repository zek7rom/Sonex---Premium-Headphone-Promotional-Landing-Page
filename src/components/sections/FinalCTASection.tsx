import { useCart } from '../../context/CartContext'
import { Button } from '../ui/Button'
import { EditorialImage } from '../ui/EditorialImage'
import { Reveal } from '../ui/Reveal'
export function FinalCTASection() {
  const { count, openCart } = useCart()
  const shop = () => {
    if (count) { openCart(); return }
    const control = document.getElementById('purchase-button')
    control?.focus({ preventScroll: true })
    document.getElementById('product')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
  }
  return <section className="final-cta-wrap container"><Reveal className="final-cta"><EditorialImage name="headphone-cta" alt="Dramatic close-up of matte-black SONEX headphones with their signature muted-green earcup ring" className="cta-photo" /><div className="cta-copy"><p className="eyebrow">EXPERIENCE SONEX</p><h2>Your Sound.<br />Your World.</h2><p>Premium sound, lasting comfort, and a listening experience designed around you.</p><div className="cta-actions"><Button variant="light" onClick={shop}>Shop Now</Button><span>$249.00<span>YOUR SOUND STARTS HERE.</span></span></div></div></Reveal></section>
}
