import { features } from '../../data/features'
import { SectionHeading } from '../ui/SectionHeading'
import { FeatureCard } from '../ui/FeatureCard'
import { Reveal } from '../ui/Reveal'
export function FeaturesSection() {
  return <section id="features" className="section features-section"><div className="container"><Reveal><SectionHeading eyebrow="CORE FEATURES" title={<>Sound, Comfort, and Control<br className="desktop-break" /> in Perfect Balance</>} description="Everything you need. Nothing between you and your music." /></Reveal><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">{features.map((feature, index) => <Reveal key={feature.title} delay={(index % 3) * 0.05}><FeatureCard {...feature} /></Reveal>)}</div></div></section>
}
