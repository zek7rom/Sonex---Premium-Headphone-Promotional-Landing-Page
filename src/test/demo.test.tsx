import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { CartProvider, useCart } from '../context/CartContext'
import { DemoProvider, useDemo } from '../context/DemoContext'
import DemoDialog from '../components/ui/DemoDialog'
import { DEMO_ORDERS_KEY, DEMO_SESSION_KEY, loadDemoOrders, loadDemoProfile } from '../lib/demo'
import { CART_KEY } from '../data/product'

function Harness() {
  const cart = useCart(), demo = useDemo()
  return <><button onClick={() => cart.addItem('cream')}>Add cream</button><button onClick={demo.beginCheckout}>Checkout</button><button onClick={demo.openAccount}>Account</button><output data-testid="bag">{cart.count}</output>{demo.panel && <DemoDialog />}</>
}
const mount = () => render(<CartProvider><DemoProvider><Harness /></DemoProvider></CartProvider>)

describe('fictional account and checkout', () => {
  it('rejects invalid sessions and damaged or tampered order data', () => {
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify('real@somewhere.com'))
    localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify([null, { id: 'bad' }, {
      id: 'SONEX-test', email: 'alex@example.com', createdAt: new Date().toISOString(),
      items: [{ variantId: 'cream', quantity: 1 }], shipping: 'standard', total: 1,
    }]))
    expect(loadDemoProfile()).toBeNull()
    expect(loadDemoOrders()).toEqual([])
    localStorage.setItem(DEMO_ORDERS_KEY, 'broken JSON')
    expect(loadDemoOrders()).toEqual([])
  })

  it('validates signup, supports recovery, and restores the fictional session', async () => {
    const user = userEvent.setup(), view = mount()
    await user.click(screen.getByText('Account'))
    await user.click(screen.getByRole('button', { name: 'Create demo account' }))
    await user.click(screen.getByRole('button', { name: 'Create demo account' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Acknowledge')
    await user.click(screen.getByLabelText(/I understand this creates/))
    await user.click(screen.getByLabelText('Try a mismatched sample confirmation'))
    await user.click(screen.getByRole('button', { name: 'Create demo account' }))
    expect(screen.getByRole('alert')).toHaveTextContent('don’t match')
    await user.click(screen.getByLabelText('Try a mismatched sample confirmation'))
    await user.click(screen.getByRole('button', { name: 'Create demo account' }))
    expect(screen.getByText('Alex Morgan')).toBeInTheDocument()
    expect(localStorage.getItem(DEMO_SESSION_KEY)).toBe(JSON.stringify('alex@example.com'))
    view.unmount(); mount()
    await user.click(screen.getByText('Account'))
    expect(screen.getByText('Your SONEX space.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Sign out' }))
    await user.click(screen.getByRole('button', { name: 'Forgot password?' }))
    await user.click(screen.getByRole('button', { name: 'Simulate password recovery' }))
    expect(within(screen.getByRole('dialog')).getByRole('status')).toHaveTextContent('No email was sent')
    await user.click(screen.getByRole('button', { name: 'Continue to demo reset' }))
    await user.click(screen.getByRole('button', { name: 'Confirm demo password reset' }))
    expect(within(screen.getByRole('dialog')).getByRole('status')).toHaveTextContent('No password was stored or changed')
  })

  it('preserves checkout intent and bag through failures, then creates one order and clears the bag', async () => {
    const user = userEvent.setup()
    mount()
    await user.click(screen.getByText('Add cream'))
    await user.click(screen.getByText('Checkout'))
    await user.click(screen.getByRole('button', { name: 'Sign in & continue checkout' }))
    await user.click(screen.getByLabelText(/Express delivery/))
    expect(screen.getByText('$264.00')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Continue to review & payment' }))
    await user.click(screen.getByRole('button', { name: 'Place demo order' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Confirm that this is a simulated order')
    await user.click(screen.getByLabelText(/I understand this is a simulated order/))
    await user.selectOptions(screen.getByLabelText('Demonstration scenario'), 'declined')
    await user.click(screen.getByRole('button', { name: 'Place demo order' }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('sample payment was declined'))
    expect(screen.getByTestId('bag')).toHaveTextContent('1')
    expect(loadDemoOrders()).toHaveLength(0)
    await user.selectOptions(screen.getByLabelText('Demonstration scenario'), 'cancelled')
    await user.click(screen.getByRole('button', { name: 'Place demo order' }))
    await screen.findByText('No rush. Your bag is saved.')
    expect(loadDemoOrders()).toHaveLength(0)
    await user.click(screen.getByRole('button', { name: 'Return to checkout' }))
    await user.click(screen.getByLabelText(/I understand this is a simulated order/))
    const submit = screen.getByRole('button', { name: 'Place demo order' })
    fireEvent.click(submit); fireEvent.click(submit)
    await screen.findByText('Good sound is on your horizon.')
    expect(loadDemoOrders()).toHaveLength(1)
    expect(loadDemoOrders()[0]).toMatchObject({ total: 264, shipping: 'express', items: [{ variantId: 'cream', quantity: 1 }] })
    expect(localStorage.getItem(CART_KEY)).toBe('[]')
    await user.click(screen.getByRole('button', { name: 'View my demo orders' }))
    expect(screen.getByText('Amount charged: $0.00 · No delivery will occur.')).toBeInTheDocument()
  })

  it('isolates order history by sample identity and resets only store demo data', async () => {
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify('alex@example.com'))
    localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify([{ id: 'SONEX-other', email: 'jordan@example.com', createdAt: new Date().toISOString(), items: [{ variantId: 'black', quantity: 1 }], shipping: 'standard', total: 249 }]))
    localStorage.setItem('unrelated', 'keep')
    const user = userEvent.setup(); mount()
    await user.click(screen.getByText('Account'))
    expect(screen.queryByText('SONEX-other')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Reset demo data' }))
    await user.click(screen.getByRole('button', { name: 'Confirm reset' }))
    expect(loadDemoOrders()).toEqual([])
    expect(loadDemoProfile()).toBeNull()
    expect(localStorage.getItem('unrelated')).toBe('keep')
  })
})
