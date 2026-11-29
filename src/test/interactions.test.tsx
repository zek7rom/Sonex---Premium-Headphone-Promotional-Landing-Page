import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { MotionConfig, LazyMotion, domAnimation } from 'motion/react'
import { CartProvider } from '../context/CartContext'
import { DemoProvider } from '../context/DemoContext'
import { ProductShowcaseSection } from '../components/sections/ProductShowcaseSection'
import { NewsletterSection } from '../components/sections/NewsletterSection'
import { Accordion } from '../components/ui/Accordion'
import { Header } from '../components/layout/Header'
import { AssetImage } from '../components/ui/AssetImage'
describe('product and page interactions', () => {
  it('changes image, accessible selection, label, and cart variant together', async () => {
    const user = userEvent.setup()
    render(<MotionConfig reducedMotion="always"><LazyMotion features={domAnimation}><CartProvider><ProductShowcaseSection /></CartProvider></LazyMotion></MotionConfig>)
    await user.click(screen.getByRole('radio', { name: 'Soft Cream' }))
    expect(screen.getByRole('radio', { name: 'Soft Cream' })).toBeChecked()
    await waitFor(() => expect(screen.getByRole('img', { name: /SONEX One in Soft Cream/ })).toHaveAttribute('src', '/images/product-cream.webp'))
    await user.click(screen.getByRole('button', { name: 'Add to Cart' }))
    expect(localStorage.getItem('audix-cart-v1')).toContain('cream')
  })
  it('supports arrow, Home, and End keys in the gallery', async () => {
    const user = userEvent.setup()
    render(<LazyMotion features={domAnimation}><CartProvider><ProductShowcaseSection /></CartProvider></LazyMotion>)
    screen.getByRole('tab', { name: 'Full view' }).focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Earcup detail' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Earcup detail' })).toHaveAttribute('aria-selected', 'true')
    await user.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Headband detail' })).toHaveFocus()
    await user.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: 'Full view' })).toHaveFocus()
  })
  it('opens and closes mobile navigation with functional links', async () => {
    const user = userEvent.setup()
    render(<CartProvider><DemoProvider><Header /><section id="features"><h2>Features destination</h2></section></DemoProvider></CartProvider>)
    const trigger = screen.getByRole('button', { name: 'Open navigation' })
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument()
    await user.click(screen.getAllByRole('link', { name: 'Features' })[1])
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
  it('toggles an FAQ answer with correct ARIA state', async () => {
    const user = userEvent.setup()
    render(<Accordion question="Battery?" answer="Up to 40 hours." />)
    const button = screen.getByRole('button', { name: 'Battery?' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region')).toHaveTextContent('Up to 40 hours.')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })
  it('validates email and identifies successful submission as a demo', async () => {
    const user = userEvent.setup()
    render(<NewsletterSection />)
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email')
    await user.type(screen.getByRole('textbox', { name: 'Your email address' }), 'listener@example.com')
    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(screen.getByRole('status')).toHaveTextContent('Your email was not saved or subscribed')
    expect(localStorage.length).toBe(0)
  })
  it('labels a fallback when a product image is missing', () => {
    render(<AssetImage src="/missing.webp" alt="SONEX One in Midnight Black" />)
    fireEvent.error(screen.getByRole('img'))
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'SONEX One in Midnight Black')
    expect(screen.getByText('Image unavailable')).toBeInTheDocument()
  })
})
