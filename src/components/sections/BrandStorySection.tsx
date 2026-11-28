import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { EditorialImage } from '../ui/EditorialImage'
export function BrandStorySection() {
  return <section id="about" className="section story-section container" aria-label="The idea behind SONEX">
    <Reveal><SectionHeading eyebrow="THE IDEA BEHIND SONEX" title={<>Designed to Stay,<br />Made to Inspire Generations</>} description="Headphones that move with you — built for comfort, clarity, and the future." /></Reveal>
    <div className="story-grid"><Reveal className="story-image story-image-first"><EditorialImage name="lifestyle-woman" alt="Portrait of a woman with long dark hair wearing black SONEX headphones with a green accent ring" width={1086} height={1448} sizes="(min-width: 1280px) 456px, (min-width: 768px) 40vw, 100vw" /><span className="image-note">Less noise. More you.</span></Reveal>
      <Reveal className="story-image story-image-second" delay={0.1}><EditorialImage name="lifestyle-man" alt="Side-profile portrait of a curly-haired man in a white shirt wearing black headphones with a green accent ring" width={1086} height={1448} sizes="(min-width: 1280px) 456px, (min-width: 768px) 40vw, 100vw" /><span className="image-note">Considered in every detail.</span></Reveal></div>
  </section>
}
