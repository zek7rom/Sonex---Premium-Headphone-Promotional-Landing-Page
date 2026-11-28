import type { LucideIcon } from 'lucide-react'
export function FeatureCard({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return <article className="feature-card"><span className="feature-icon"><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p></article>
}
