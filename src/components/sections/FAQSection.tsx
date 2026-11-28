import { faqs } from '../../data/faq'
import { SectionHeading } from '../ui/SectionHeading'
import { Accordion } from '../ui/Accordion'
import { Reveal } from '../ui/Reveal'
export function FAQSection() {
  return <section id="faq" className="section faq-section container"><Reveal><div className="faq-grid"><div><SectionHeading align="left" eyebrow="A LITTLE MORE CLARITY" title={<>Frequently<br />Asked Questions</>} description="Everything else you want to know." /><a className="faq-contact" href="#newsletter">Stay connected with SONEX</a></div><div>{faqs.map(faq => <Accordion key={faq.question} {...faq} />)}</div></div></Reveal></section>
}
