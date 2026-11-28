import { lazy, Suspense, useState } from 'react'
import { useCart } from './context/CartContext'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { BrandStorySection } from './components/sections/BrandStorySection'
import { FeaturesSection } from './components/sections/FeaturesSection'
import { ProductShowcaseSection } from './components/sections/ProductShowcaseSection'
import { LifestyleSection } from './components/sections/LifestyleSection'
import { SpecificationsSection } from './components/sections/SpecificationsSection'
import { ReviewsSection } from './components/sections/ReviewsSection'
import { FinalCTASection } from './components/sections/FinalCTASection'
import { NewsletterSection } from './components/sections/NewsletterSection'
import { FAQSection } from './components/sections/FAQSection'
import { AnalyticsConsent } from './components/ui/AnalyticsConsent'
import { CartConfirmation } from './components/ui/CartConfirmation'
const CartDrawer = lazy(() => import('./components/ui/CartDrawer'))
export default function App() {
  const { announcement, isOpen } = useCart()
  const [cartLoaded, setCartLoaded] = useState(false)
  const [analyticsOpen, setAnalyticsOpen] = useState(false)
  if (isOpen && !cartLoaded) setCartLoaded(true)
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><HeroSection /><BrandStorySection /><FeaturesSection /><ProductShowcaseSection /><LifestyleSection /><SpecificationsSection /><ReviewsSection /><FinalCTASection /><NewsletterSection /><FAQSection /></main><Footer onAnalytics={() => setAnalyticsOpen(true)} /><CartConfirmation />{cartLoaded && <Suspense fallback={null}><CartDrawer /></Suspense>}<div className="sr-only" role="status" aria-live="polite">{announcement}</div><AnalyticsConsent requested={analyticsOpen} onClose={() => setAnalyticsOpen(false)} /></>
}
