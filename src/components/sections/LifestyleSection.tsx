import { SectionHeading } from '../ui/SectionHeading'
import { EditorialImage } from '../ui/EditorialImage'
import { Reveal } from '../ui/Reveal'
export function LifestyleSection() {
  return <section className="lifestyle-section" aria-label="Built for your world"><EditorialImage name="lifestyle-banner" alt="A man in a black hoodie wearing SONEX headphones with his eyes closed, immersed in music" className="lifestyle-photo" width={1774} height={887} sizes="100vw" /><div className="container lifestyle-content"><Reveal><SectionHeading align="left" eyebrow="BUILT FOR YOUR WORLD" title={<>Music That<br />Moves With You</>} description="From focused work sessions to daily commutes, SONEX delivers a rich, immersive listening experience wherever life takes you." /><span className="lifestyle-caption">YOUR MOMENT. YOUR MUSIC.</span></Reveal></div></section>
}
