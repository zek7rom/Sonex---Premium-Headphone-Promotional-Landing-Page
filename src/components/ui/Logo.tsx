import { AudioLines } from 'lucide-react'
import { handleSectionLink } from '../../lib/navigation'
export function Logo({ light = false }: { light?: boolean }) {
  return <a href="#home" onClick={handleSectionLink} className={'logo' + (light ? ' logo-light' : '')} aria-label="SONEX home"><AudioLines aria-hidden="true" strokeWidth={1.8} /><span>SONEX<span className="logo-dot">.</span></span></a>
}
