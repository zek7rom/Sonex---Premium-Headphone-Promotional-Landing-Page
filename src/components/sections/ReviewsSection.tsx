import { reviews } from '../../data/reviews'
import { SectionHeading } from '../ui/SectionHeading'
import { ReviewCard } from '../ui/ReviewCard'
import { Reveal } from '../ui/Reveal'
export function ReviewsSection() {
  return <section id="reviews" className="section reviews-section"><div className="container"><Reveal><SectionHeading eyebrow="WHAT LISTENERS ARE SAYING" title="Sound Worth Talking About" description="See why listeners love the SONEX experience." /></Reveal><div className="reviews-grid">{reviews.map((review, index) => <Reveal key={review.name} delay={index * 0.06}><ReviewCard review={review} index={index} /></Reveal>)}</div><p className="reviews-disclaimer">Sample testimonials written for this fictional product. These are not verified customer reviews.</p></div></section>
}
