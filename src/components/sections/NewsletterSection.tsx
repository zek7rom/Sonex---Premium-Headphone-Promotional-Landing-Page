import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check, Mail } from 'lucide-react'
import { track } from '../../lib/analytics'
import { Button } from '../ui/Button'
import { EditorialImage } from '../ui/EditorialImage'
export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError('Enter a valid email address, such as you@example.com.'); setSuccess(false); return }
    setError('')
    setSuccess(true)
    setEmail('')
    track('newsletter_submit', { submission_type: 'validated_demo', subscription_confirmed: false })
  }
  return <section id="newsletter" className="newsletter-section"><EditorialImage name="headphone-cta" alt="" className="newsletter-photo" sizes="50vw" /><div className="container newsletter-grid"><div><p className="eyebrow">STAY IN THE LOOP</p><h2>Better Sound Starts Here</h2><p>Get product updates, exclusive announcements, and the latest from SONEX.</p></div><div>
    {success ? <div className="newsletter-success" role="status"><Check size={22} aria-hidden="true" /><div><strong>That’s a sound choice.</strong><p>Demo complete. Your email was not saved or subscribed.</p><button className="text-button" onClick={() => setSuccess(false)}>Try another email</button></div></div> : <form noValidate onSubmit={submit}><label htmlFor="newsletter-email">Your email address</label><div className={'newsletter-field' + (error ? ' has-error' : '')}><Mail size={19} aria-hidden="true" /><input id="newsletter-email" type="email" autoComplete="email" inputMode="email" placeholder="Enter your email address" value={email} onChange={event => { setEmail(event.target.value); if (error) setError('') }} aria-invalid={!!error} aria-describedby={error ? 'newsletter-error newsletter-demo' : 'newsletter-demo'} required /><Button variant="light" type="submit">Subscribe</Button></div>{error && <p id="newsletter-error" className="form-error" role="alert">{error}</p>}</form>}
    <p id="newsletter-demo" className="newsletter-demo">Demo form — no emails are collected or sent.</p>
  </div></div></section>
}
