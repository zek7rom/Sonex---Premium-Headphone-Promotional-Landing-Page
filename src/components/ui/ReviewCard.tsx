import { Star } from 'lucide-react'
import type { reviews } from '../../data/reviews'
export function ReviewCard({ review, index }: { review: (typeof reviews)[number]; index: number }) {
  return <figure className="review-card"><div className="review-stars" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill="currentColor" strokeWidth={0} aria-hidden="true" />)}</div><blockquote>“{review.quote}”</blockquote><figcaption><span className={'review-avatar avatar-' + index} aria-hidden="true">{review.initials}</span><span><strong>{review.name}</strong><span className="sample-label">Sample listener</span></span></figcaption></figure>
}
