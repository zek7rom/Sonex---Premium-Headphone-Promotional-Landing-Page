import { useId, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import type { ProductVariant } from '../../data/product'
import { AssetImage } from './AssetImage'
const views = [{ name: 'Full view', crop: 'full' }, { name: 'Earcup detail', crop: 'earcup' }, { name: 'Headband detail', crop: 'headband' }]
export function ProductGallery({ variant }: { variant: ProductVariant }) {
  const [view, setView] = useState(0)
  const reduced = useReducedMotion()
  const id = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const select = (index: number, focus = false) => {
    const next = (index + views.length) % views.length
    setView(next)
    if (focus) tabs.current[next]?.focus()
  }
  return <div className="product-gallery">
    <div className="gallery-stage"><span className="gallery-tag"><span className="tiny-dot" /> SONEX ONE</span><Maximize2 className="gallery-expand-icon" size={17} aria-hidden="true" />
      <div role="tabpanel" id={id + '-panel'} aria-labelledby={id + '-tab-' + view} className={'product-frame crop-' + views[view].crop}>
        <AnimatePresence mode="wait" initial={false}><m.div key={variant.id + view} initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.18 }}>
          <AssetImage src={variant.image} srcSet={variant.image.replace(".webp", "-640.webp") + " 640w, " + variant.image.replace(".webp", "-960.webp") + " 960w, " + variant.image + " 1536w"} sizes="(min-width: 1280px) 610px, (min-width: 768px) 46vw, 100vw" width={1536} height={1536} alt={'SONEX One in ' + variant.name + ', ' + views[view].name.toLowerCase()} loading="lazy" decoding="async" />
        </m.div></AnimatePresence>
      </div>
      <button className="gallery-arrow previous" onClick={() => select(view - 1)} aria-label="Previous product view"><ChevronLeft size={20} /></button>
      <button className="gallery-arrow next" onClick={() => select(view + 1)} aria-label="Next product view"><ChevronRight size={20} /></button>
      <span className="gallery-caption" aria-live="polite">{views[view].name}</span>
    </div>
    <div className="gallery-tabs" role="tablist" aria-label="Product views">{views.map((item, index) => <button key={item.name} ref={node => { tabs.current[index] = node }} id={id + '-tab-' + index} role="tab" aria-selected={view === index} aria-controls={id + '-panel'} tabIndex={view === index ? 0 : -1} onClick={() => select(index)} onKeyDown={event => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        event.preventDefault()
        select(event.key === 'Home' ? 0 : event.key === 'End' ? views.length - 1 : view + (event.key === 'ArrowRight' ? 1 : -1), true)
      }
    }}><span className={'thumbnail crop-' + item.crop}><AssetImage src={variant.image.replace(".webp", "-640.webp")} alt="" width={80} height={80} loading="lazy" /></span><span>{item.name}</span></button>)}</div>
  </div>
}
