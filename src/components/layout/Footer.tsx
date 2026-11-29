import { useState } from 'react'
import { X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Modal } from '../ui/Modal'
const columns = [
  { title: 'Shop', links: [{ label: 'Headphones', href: '#product' }, { label: 'Features', href: '#features' }, { label: 'Specifications', href: '#technology' }] },
  { title: 'Support', links: [{ label: 'FAQs', href: '#faq' }, { label: 'Contact', demo: 'Contact' }, { label: 'Returns', href: '#faq' }] },
  { title: 'Company', links: [{ label: 'About SONEX', href: '#about' }, { label: 'Our Story', href: '#about' }] },
  { title: 'Follow Us', links: [{ label: 'Instagram', demo: 'Instagram' }, { label: 'YouTube', demo: 'YouTube' }, { label: 'TikTok', demo: 'TikTok' }] },
]
export function Footer({ onAnalytics }: { onAnalytics: () => void }) {
  const [demo, setDemo] = useState<string | null>(null)
  return <><footer className="site-footer"><div className="container"><div className="footer-top"><div className="footer-brand"><Logo light /><p>Hear Every Detail.<br />A little closer to what moves you.</p><span className="footer-demo-label">A fictional brand. A real love for design.</span></div><div className="footer-columns">{columns.map(column => <div key={column.title}><h3>{column.title}</h3><ul>{column.links.map(link => <li key={link.label}>{'href' in link ? <a href={link.href}>{link.label}</a> : <button onClick={() => setDemo(link.demo)}>{link.label}<span className="sr-only"> (demo)</span><span className="demo-link-tag" aria-hidden="true">demo</span></button>}</li>)}</ul></div>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SONEX. Portfolio demonstration.</span><div><button onClick={() => setDemo('Privacy')}>Privacy & demo information</button><button onClick={onAnalytics}>Analytics preferences</button><a href="#home">Back to top</a></div></div></div></footer>
    <Modal open={!!demo} onClose={() => setDemo(null)} id="demo-info" labelId="demo-info-title" className="info-dialog"><div className="dialog-top"><h2 id="demo-info-title">{demo === 'Privacy' ? 'Made for demonstration.' : demo + ' · demo'}</h2><button className="icon-button" onClick={() => setDemo(null)} aria-label="Close information"><X /></button></div><p>{demo === 'Privacy' ? 'SONEX is a fictional portfolio project. Your bag, fictional account session, demo orders, and analytics preferences are stored in this browser. Passwords and payment details are not collected. Sign out using the account menu or use Reset demo data to clear the demo account, orders, and bag. The newsletter does not save or transmit your email. Optional Google Analytics loads only after you accept analytics and only when a measurement ID is configured. You can change your preference in the footer.' : demo === 'Contact' ? 'SONEX is a fictional brand and has no active support inbox. Explore the FAQs for sample product information. No messages or real orders are sent through this demonstration.' : 'This is a demonstration link. SONEX has no connected ' + demo + ' account, so you can keep exploring right here.'}</p></Modal>
  </>
}
