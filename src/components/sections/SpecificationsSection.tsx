import { AudioLines, BatteryFull, Bluetooth, CircleDot, Feather, Package, SlidersHorizontal, Usb } from 'lucide-react'
import { EditorialImage } from '../ui/EditorialImage'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
const specifications = [
  { icon: CircleDot, label: 'Driver', value: '40mm Dynamic Drivers' },
  { icon: AudioLines, label: 'Noise Cancellation', value: 'Active Noise Cancellation' },
  { icon: Bluetooth, label: 'Connectivity', value: 'Bluetooth 5.3' },
  { icon: BatteryFull, label: 'Battery Life', value: 'Up to 40 Hours' },
  { icon: Usb, label: 'Charging', value: 'USB-C Fast Charging' },
  { icon: Feather, label: 'Weight', value: '250g' },
  { icon: SlidersHorizontal, label: 'Controls', value: 'On-Ear Controls' },
  { icon: Package, label: 'Included', value: 'Headphones, Charging Cable, Carrying Case' },
]
export function SpecificationsSection() {
  return <section id="technology" className="section specs-section container"><Reveal><SectionHeading eyebrow="TECHNICAL SPECIFICATIONS" title="The Details That Matter" description="Precision-engineered performance in a design made for everyday listening." /></Reveal><div className="specs-grid"><Reveal className="specs-image"><EditorialImage name="headphone-detail" alt="Close-up of the SONEX One matte black earcup, showing the circular sage-green ring and textured cushioning" width={1254} height={1254} /><span>Beautifully built. Down to the last detail.</span></Reveal><Reveal><dl className="specs-list">{specifications.map(({ icon: Icon, label, value }) => <div className="spec-row" key={label}><dt><Icon size={20} strokeWidth={1.5} aria-hidden="true" /><span>{label}</span></dt><dd>{value}</dd></div>)}</dl><p className="specs-disclaimer">Fictional specifications for a portfolio concept. Performance claims have not been independently verified.</p></Reveal></div></section>
}
