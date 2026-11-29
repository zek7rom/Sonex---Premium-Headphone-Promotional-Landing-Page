import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Check, CheckCircle2, CreditCard, Headphones, LogOut, Mail, Package, RotateCcw, Truck, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import { demoProfiles, displayOrderDate, SAMPLE_PASSWORD, shippingCost, type DemoOrder, type Shipping } from '../../lib/demo'
import { findVariant, money, PRICE } from '../../data/product'
import { track } from '../../lib/analytics'
import { AssetImage } from './AssetImage'
import { Button } from './Button'
import { Modal } from './Modal'

const titles = { login: 'Welcome back.', signup: 'Your sound. Your space.', forgot: 'Let’s get you back in.', reset: 'A fresh start.', account: 'Your SONEX space.', checkout: 'A little closer to the music.' }

export default function DemoDialog() {
  const { panel, closeDemo } = useDemo()
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (!panel) return
    const target = panel === 'checkout' ? heading.current?.closest('dialog')?.querySelector<HTMLElement>('.checkout-fields>h3') : null
    const focusTarget = target ?? heading.current
    focusTarget?.focus()
  }, [panel])
  return <Modal id="sonex-demo" open={!!panel} onClose={closeDemo} labelId="sonex-demo-title" className={'commerce-dialog' + (panel === 'checkout' || panel === 'account' ? ' commerce-dialog-wide' : '')}>
    <div className="commerce-top"><span className="commerce-brand"><Headphones size={19} aria-hidden="true" /> SONEX<span>DEMO EXPERIENCE</span></span><button className="icon-button" onClick={closeDemo} aria-label="Close demo"><X size={21} /></button></div>
    <div className="commerce-heading"><span className="eyebrow">{panel === 'checkout' ? 'THE FINISHING TOUCH' : panel === 'account' ? 'MADE FOR THE WAY YOU LISTEN' : 'GOOD SOUND STARTS HERE'}</span><h2 id="sonex-demo-title" ref={heading} tabIndex={-1}>{panel ? titles[panel] : ''}</h2></div>
    {panel && <><p className="demo-notice">A simulated experience using fictional details. No real payments, emails, or deliveries.</p>{panel === 'account' ? <Account /> : panel === 'checkout' ? <Checkout /> : <Auth key={panel} />}</>}
  </Modal>
}

function Auth() {
  const { panel, checkoutPending, showPanel, signIn } = useDemo()
  const signup = panel === 'signup', forgot = panel === 'forgot', reset = panel === 'reset'
  const [email, setEmail] = useState<string>(demoProfiles[0].email)
  const [terms, setTerms] = useState(false)
  const [mismatch, setMismatch] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  function submit(event: FormEvent) {
    event.preventDefault()
    if ((signup || reset) && mismatch) { setError('The sample passwords don’t match. Restore the matching sample to continue.'); return }
    if (signup && !terms) { setError('Acknowledge the demonstration terms to create a demo account.'); return }
    setError('')
    if (forgot || reset) { setSuccess(true); return }
    signIn(email)
  }
  if (success) return <div className="demo-result" role="status"><span className="commerce-status-icon">{forgot ? <Mail /> : <CheckCircle2 />}</span><h3>{forgot ? 'Recovery preview complete.' : 'Demo password reset complete.'}</h3><p>{forgot ? 'No email was sent. Continue to preview the reset screen.' : 'No password was stored or changed. You can now return to demo sign-in.'}</p><Button onClick={() => showPanel(forgot ? 'reset' : 'login')}>{forgot ? 'Continue to demo reset' : 'Back to sign in'}</Button></div>
  return <>
    <p className="commerce-intro">{signup ? 'Create a fictional account and keep your demo orders in one place.' : forgot ? 'Choose a sample account to explore password recovery.' : reset ? 'Preview password confirmation with the supplied sample values.' : checkoutPending ? 'Sign in to continue checkout. Your selected finishes are saved in your bag.' : 'Sign in to explore your account and try the complete shopping experience.'}</p>
    <form className="commerce-form" onSubmit={submit} noValidate autoComplete="off">
      <label className="commerce-field"><span>Sample account</span><select value={email} onChange={event => setEmail(event.target.value)}>{demoProfiles.map(profile => <option key={profile.email} value={profile.email}>{profile.name} · {profile.email}</option>)}</select></label>
      {!forgot && <label className="commerce-field"><span>Demonstration password</span><input type="password" value={SAMPLE_PASSWORD} readOnly autoComplete="off" aria-describedby="sample-password-help" /><small id="sample-password-help">Fixed sample password. No credentials are collected or stored.</small></label>}
      {(signup || reset) && <><label className="commerce-field"><span>Confirm demonstration password</span><input type="password" value={mismatch ? 'SampleMismatch' : SAMPLE_PASSWORD} readOnly autoComplete="off" /></label><label className="commerce-check"><input type="checkbox" checked={mismatch} onChange={event => { setMismatch(event.target.checked); setError('') }} /><span>Try a mismatched sample confirmation</span></label></>}
      {signup && <label className="commerce-check"><input type="checkbox" checked={terms} onChange={event => { setTerms(event.target.checked); setError('') }} /><span>I understand this creates a fictional demo account stored only in this browser.</span></label>}
      {error && <p className="commerce-error" role="alert">{error}</p>}
      {!signup && !forgot && !reset && <button type="button" className="text-button auth-forgot" onClick={() => showPanel('forgot')}>Forgot password?</button>}
      <Button className="w-full" type="submit">{signup ? 'Create demo account' : forgot ? 'Simulate password recovery' : reset ? 'Confirm demo password reset' : checkoutPending ? 'Sign in & continue checkout' : 'Sign in to demo'}</Button>
    </form>
    <div className="auth-switch">{signup ? <>Already exploring? <button className="text-button" onClick={() => showPanel('login')}>Sign in</button></> : forgot || reset ? <button className="text-button" onClick={() => showPanel('login')}>Back to sign in</button> : <>New to SONEX? <button className="text-button" onClick={() => showPanel('signup')}>Create demo account</button></>}</div>
  </>
}

function Account() {
  const { profile, orders, signOut, resetDemo, closeDemo } = useDemo()
  const [confirmReset, setConfirmReset] = useState(false)
  if (!profile) return null
  const ownOrders = orders.filter(order => order.email === profile.email)
  return <div className="account-layout">
    <aside className="account-profile"><span className="profile-avatar">{profile.initials}</span><h3>{profile.name}</h3><p>{profile.email}</p><span className="demo-badge">Fictional member</span><div className="account-benefits"><Headphones size={18} aria-hidden="true" /><p>Every finish. Every detail.<br />All your demo orders, together.</p></div><button className="text-button" onClick={signOut}><LogOut size={16} aria-hidden="true" /> Sign out</button></aside>
    <section className="account-orders" aria-labelledby="order-history-title"><div className="account-orders-top"><h3 id="order-history-title">Your demo orders</h3><span>{ownOrders.length}</span></div>
      {ownOrders.length ? <div className="order-history">{ownOrders.map(order => <article className="order-card" key={order.id}><div className="order-card-top"><div><strong>{order.id}</strong><p>{displayOrderDate(order.createdAt)}</p></div><span className="demo-badge"><Check size={13} aria-hidden="true" /> Demo confirmed</span></div><OrderItems order={order} /><div className="order-card-bottom"><span>{order.shipping === 'express' ? 'Express' : 'Standard'} demo shipping</span><strong>{money(order.total)}</strong></div><p className="order-charge">Amount charged: $0.00 · No delivery will occur.</p></article>)}</div> : <div className="account-empty"><Package size={38} strokeWidth={1.2} aria-hidden="true" /><h3>Your next favorite awaits.</h3><p>Complete a demo checkout and your order will appear here.</p><Button variant="outline" onClick={closeDemo}>Continue shopping</Button></div>}
      <div className="demo-reset">{confirmReset ? <><p>Clear all fictional accounts, demo orders, and the shopping bag from this browser?</p><div className="commerce-actions"><Button variant="outline" onClick={() => setConfirmReset(false)}>Keep demo data</Button><Button onClick={resetDemo}>Confirm reset</Button></div></> : <button className="text-button" onClick={() => setConfirmReset(true)}><RotateCcw size={14} aria-hidden="true" /> Reset demo data</button>}</div>
    </section>
  </div>
}

function OrderItems({ order }: { order: Pick<DemoOrder, 'items'> }) {
  return <div className="checkout-products">{order.items.map(item => { const variant = findVariant(item.variantId); return <div className="checkout-product" key={item.variantId}><AssetImage src={variant.image.replace('.webp', '-640.webp')} alt={'SONEX One in ' + variant.name} width={64} height={72} /><div><strong>SONEX One</strong><p>{variant.name} · Qty {item.quantity}</p></div><strong>{money(PRICE * item.quantity)}</strong></div> })}</div>
}

function Checkout() {
  const { profile, placeOrder, closeDemo, showPanel } = useDemo()
  const cart = useCart()
  const [step, setStep] = useState(1)
  const [shipping, setShipping] = useState<Shipping>('standard')
  const [scenario, setScenario] = useState('success')
  const [terms, setTerms] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<'cancelled' | DemoOrder | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const submitting = useRef(false)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  useEffect(() => { stepHeading.current?.focus() }, [step, result])

  function backToBag() { closeDemo(); cart.openCart() }
  function submit(event: FormEvent) {
    event.preventDefault()
    if (submitting.current) return
    setError('')
    if (step === 1) { setStep(2); return }
    if (!terms) { setError('Confirm that this is a simulated order before continuing.'); return }
    submitting.current = true
    setBusy(true)
    timer.current = setTimeout(() => {
      if (scenario === 'declined') {
        setError('The sample payment was declined. Your bag is saved. Choose a successful payment to try again.')
        track('demo_checkout_failed', { scenario: 'declined' })
      } else if (scenario === 'cancelled') {
        setResult('cancelled')
        track('demo_checkout_cancelled')
      } else {
        const order = placeOrder(shipping)
        if (order) setResult(order)
        else setError('Your bag or demo session has changed. Return to your bag and try again.')
      }
      submitting.current = false
      setBusy(false)
    }, 700)
  }
  if (result === 'cancelled') return <div className="demo-result"><span className="commerce-status-icon"><Package size={30} strokeWidth={1.3} /></span><h3 ref={stepHeading} tabIndex={-1}>No rush. Your bag is saved.</h3><p>The demo checkout was cancelled. No order was created and nothing was charged.</p><div className="commerce-actions"><Button onClick={() => { setResult(null); setScenario('success'); setTerms(false) }}>Return to checkout</Button><Button variant="outline" onClick={backToBag}>Back to bag</Button></div></div>
  if (result) return <div className="checkout-success"><div className="demo-result"><span className="commerce-status-icon"><CheckCircle2 size={30} /></span><span className="eyebrow">DEMO ORDER CONFIRMED</span><h3 ref={stepHeading} tabIndex={-1}>Good sound is on your horizon.</h3><p>Your simulated order is complete. No real payment or shipment was made.</p></div><div className="receipt"><p className="receipt-id">{result.id}</p><OrderItems order={result} /><dl className="checkout-totals"><div><dt>Illustrative order total</dt><dd>{money(result.total)}</dd></div><div className="checkout-grand-total"><dt>Amount charged</dt><dd>$0.00</dd></div></dl><p className="commerce-fine-print">Saved to {profile?.name}’s demo order history in this browser. No confirmation email was sent.</p></div><div className="commerce-actions"><Button onClick={() => showPanel('account')}>View my demo orders</Button><Button variant="outline" onClick={closeDemo}>Continue shopping</Button></div></div>
  if (!profile || !cart.count) return <div className="demo-result"><h3>Your bag needs a little sound.</h3><p>Add a pair of SONEX One headphones to begin a demo order.</p><Button onClick={backToBag}>Return to bag</Button></div>
  return <>
    <ol className="checkout-steps" aria-label="Checkout progress"><li aria-current={step === 1 ? 'step' : undefined}><span>{step > 1 ? <Check size={14} /> : '1'}</span> Delivery</li><li aria-current={step === 2 ? 'step' : undefined}><span>2</span> Review & payment</li></ol>
    <form className="checkout-layout" onSubmit={submit} noValidate>
      <fieldset className="checkout-fields" disabled={busy}>
        <h3 ref={stepHeading} tabIndex={-1}>{step === 1 ? 'A destination for good sound.' : 'One last detail.'}</h3>
        {step === 1 ? <>
          <p className="commerce-intro">Signed in as {profile.name}. We’ve supplied fictional delivery details for this preview.</p>
          <div className="sample-address"><span className="commerce-label"><Package size={17} aria-hidden="true" /> Sample delivery address</span><strong>{profile.name}</strong><p>123 Demo Lane, Apt 4<br />New York, NY 10001, United States<br />{profile.email}</p><small>Fictional address · No personal information needed</small></div>
          <fieldset className="shipping-options"><legend>Delivery method</legend>{(['standard', 'express'] as const).map(method => <label className={'shipping-option' + (shipping === method ? ' is-selected' : '')} key={method}><input type="radio" name="shipping" checked={shipping === method} onChange={() => setShipping(method)} /><Truck size={20} aria-hidden="true" /><span><strong>{method === 'standard' ? 'Standard delivery' : 'Express delivery'}</strong><small>{method === 'standard' ? '3–5' : '1–2'} business days · illustrative</small></span><strong>{method === 'standard' ? 'Free' : money(15)}</strong></label>)}</fieldset>
        </> : <>
          <p className="commerce-intro">Review your selection and try a sample payment outcome.</p>
          <div className="checkout-delivery-review"><Truck size={19} aria-hidden="true" /><p><strong>{shipping === 'standard' ? 'Standard' : 'Express'} demo delivery</strong><br />{profile.name} · 123 Demo Lane, New York</p><button type="button" className="text-button" onClick={() => setStep(1)}>Edit</button></div>
          <div className="sample-card"><CreditCard size={26} aria-hidden="true" /><span className="eyebrow">FICTIONAL PAYMENT METHOD</span><strong>•••• &nbsp; •••• &nbsp; •••• &nbsp; 4242</strong><div><span>{profile.name}</span><span>SAMPLE ONLY</span></div></div>
          <p className="commerce-fine-print">Sample card only. No card details are collected.</p>
          <label className="commerce-field"><span>Demonstration scenario</span><select value={scenario} onChange={event => { setScenario(event.target.value); setError('') }}><option value="success">Successful payment</option><option value="declined">Declined payment</option><option value="cancelled">Cancelled checkout</option></select></label>
          <label className="commerce-check"><input type="checkbox" checked={terms} onChange={event => { setTerms(event.target.checked); setError('') }} /><span>I understand this is a simulated order. Nothing will be charged or delivered.</span></label>
        </>}
        {error && <p className="commerce-error" role="alert">{error}</p>}
        <Button className="w-full" type="submit" disabled={busy}>{busy ? 'Processing demo order…' : step === 1 ? 'Continue to review & payment' : 'Place demo order'}</Button>
        <button type="button" className="text-button checkout-back" onClick={step === 1 ? backToBag : () => { setStep(1); setError('') }}>{step === 1 ? 'Back to bag' : 'Back to delivery'}</button>
      </fieldset>
      <aside className="checkout-summary" aria-labelledby="checkout-summary-title"><h3 id="checkout-summary-title">Your selection <span>({cart.count})</span></h3><OrderItems order={{ items: cart.items }} /><dl className="checkout-totals"><div><dt>Subtotal</dt><dd>{money(cart.total)}</dd></div><div><dt>{shipping === 'standard' ? 'Standard' : 'Express'} shipping</dt><dd>{shipping === 'standard' ? 'Free' : money(shippingCost(shipping))}</dd></div><div><dt>Tax (demo)</dt><dd>{money(0)}</dd></div><div className="checkout-grand-total"><dt>Illustrative total</dt><dd>{money(cart.total + shippingCost(shipping))}</dd></div></dl><p className="checkout-zero"><CheckCircle2 size={17} aria-hidden="true" /> Actual amount charged: $0.00</p><p className="commerce-fine-print">All prices and delivery estimates are illustrative. Your order stays in this browser.</p></aside>
    </form>
  </>
}

