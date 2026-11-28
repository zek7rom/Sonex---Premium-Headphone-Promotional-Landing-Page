import { m, useReducedMotion } from 'motion/react'
import { Star, Headphones, AudioLines } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import { EditorialImage } from '../ui/EditorialImage'
export function HeroSection() {
  const reduced = useReducedMotion()
  return <section id="home" className="hero" aria-labelledby="hero-title">
    <EditorialImage name="hero-model" alt="A woman with her eyes closed, wearing matte-black SONEX headphones and raising one arm as she enjoys the music" className="hero-photo" width={1536} height={768} priority sizes="100vw" />
    <div className="hero-inner container">
      <m.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
        <div className="hero-rating"><span className="stars" role="img" aria-label="Five stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</span><span>TRUSTED BY MUSIC LOVERS</span></div>
        <h1 id="hero-title">HEAR EVERY<br />DETAIL<span className="heading-period">.</span></h1>
        <p className="hero-description">Experience sound the way it was meant to be heard. Premium wireless headphones designed for clarity, comfort, and complete immersion.</p>
        <div className="hero-buttons"><ButtonLink href="#product">Shop Now</ButtonLink><ButtonLink href="#features" variant="outline"><AudioLines size={17} aria-hidden="true" />Explore Features</ButtonLink></div>
        <div className="hero-quote"><span className="quote-line" /><p>“Every note. Every moment.<br />Every detail.”</p><span className="small">THE SONEX EXPERIENCE</span></div>
      </m.div>
    </div>
    <div className="hero-bottom container"><span><Headphones size={15} aria-hidden="true" /> Made for the way you listen.</span><span className="hero-bottom-right">PURE SOUND. NO DISTRACTIONS.</span></div>
  </section>
}
