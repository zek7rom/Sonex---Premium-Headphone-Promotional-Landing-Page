import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CartProvider, useCart } from '../context/CartContext'
import { CartConfirmation } from '../components/ui/CartConfirmation'
import { Modal } from '../components/ui/Modal'

function Harness() {
  const cart = useCart()
  return <>
    <button onClick={() => cart.addItem('cream')}>Add cream</button>
    <button onClick={() => cart.addItem('silver')}>Add silver</button>
    <output data-testid="cart-count">{cart.count}</output>
    <output data-testid="cart-open">{String(cart.isOpen)}</output>
    <CartConfirmation onCheckout={() => cart.closeConfirmation()} />
  </>
}

describe('added-to-cart confirmation', () => {
  it('confirms the selected finish and preserves the bag when continuing shopping', async () => {
    const user = userEvent.setup()
    render(<CartProvider><Harness /></CartProvider>)
    await user.click(screen.getByRole('button', { name: 'Add cream' }))
    expect(screen.getByRole('dialog', { name: 'Added to your cart' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'SONEX One in Soft Cream' })).toHaveAttribute('src', '/images/product-cream-640.webp')
    expect(screen.getByText('Soft Cream')).toBeInTheDocument()
    expect(screen.getByTestId('cart-open')).toHaveTextContent('false')
    expect(screen.getByRole('button', { name: 'Check out' })).toBeEnabled()
    expect(screen.getByText('Portfolio demo · Try checkout. No real charges.')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Continue shopping' }))
    expect(screen.queryByRole('dialog', { name: 'Added to your cart' })).not.toBeInTheDocument()
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1')
    expect(localStorage.getItem('audix-cart-v1')).toContain('cream')
  })

  it('updates the confirmation for subsequent additions and opens the actual cart on request', async () => {
    const user = userEvent.setup()
    render(<CartProvider><Harness /></CartProvider>)
    await user.click(screen.getByRole('button', { name: 'Add cream' }))
    await user.click(screen.getByRole('button', { name: 'Continue shopping' }))
    await user.click(screen.getByRole('button', { name: 'Add silver' }))
    expect(screen.getByText('Silver Gray')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View cart (2)' })).toBeInTheDocument()
    expect(screen.getByText('$498.00')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'View cart (2)' }))
    expect(screen.getByTestId('cart-open')).toHaveTextContent('true')
    expect(screen.queryByRole('dialog', { name: 'Added to your cart' })).not.toBeInTheDocument()
  })

  it('ignores a stale native close event after a dialog has reopened', () => {
    const onClose = vi.fn()
    render(<Modal id="strict-dialog" open onClose={onClose} labelId="strict-title"><h2 id="strict-title">Test dialog</h2></Modal>)
    const dialog = screen.getByRole('dialog', { name: 'Test dialog' }) as HTMLDialogElement
    fireEvent(dialog, new Event('close'))
    expect(onClose).not.toHaveBeenCalled()
    dialog.close()
    fireEvent(dialog, new Event('close'))
    expect(onClose).toHaveBeenCalledOnce()
  })
})
