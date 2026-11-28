import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CartProvider, restoreCart, useCart } from '../context/CartContext'
import { CART_KEY } from '../data/product'
function Harness() {
  const cart = useCart()
  return <><output data-testid="count">{cart.count}</output><output data-testid="total">{cart.total}</output><output data-testid="items">{JSON.stringify(cart.items)}</output><button onClick={() => cart.addItem('black')}>Add black</button><button onClick={() => cart.addItem('cream')}>Add cream</button><button onClick={() => cart.setQuantity('black', 3)}>Set three</button><button onClick={() => cart.setQuantity('black', 0)}>Set zero</button><button onClick={() => cart.removeItem('black')}>Remove black</button></>
}
const mount = () => render(<CartProvider><Harness /></CartProvider>)
describe('demonstration shopping bag', () => {
  it('merges matching colors and calculates totals', () => {
    mount()
    fireEvent.click(screen.getByText('Add black')); fireEvent.click(screen.getByText('Add black')); fireEvent.click(screen.getByText('Add cream'))
    expect(screen.getByTestId('count')).toHaveTextContent('3')
    expect(screen.getByTestId('total')).toHaveTextContent('747')
    expect(JSON.parse(screen.getByTestId('items').textContent!)).toHaveLength(2)
  })
  it('updates quantities and removes at zero', () => {
    mount(); fireEvent.click(screen.getByText('Add black')); fireEvent.click(screen.getByText('Set three'))
    expect(screen.getByTestId('total')).toHaveTextContent('747')
    fireEvent.click(screen.getByText('Set zero'))
    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })
  it('persists and restores a selected color on remount', () => {
    const { unmount } = mount()
    fireEvent.click(screen.getByText('Add cream'))
    expect(JSON.parse(localStorage.getItem(CART_KEY)!)).toEqual([{ variantId: 'cream', quantity: 1 }])
    unmount(); mount()
    expect(screen.getByTestId('count')).toHaveTextContent('1')
    expect(screen.getByTestId('items')).toHaveTextContent('cream')
  })
  it('removes only the requested color', () => {
    mount(); fireEvent.click(screen.getByText('Add black')); fireEvent.click(screen.getByText('Add cream')); fireEvent.click(screen.getByText('Remove black'))
    expect(screen.getByTestId('total')).toHaveTextContent('249')
    expect(screen.getByTestId('items')).not.toHaveTextContent('black')
  })
  it('ignores corrupted, unknown, and negative data and caps quantities', () => {
    localStorage.setItem(CART_KEY, JSON.stringify([{ variantId: 'unknown', quantity: 2 }, { variantId: 'black', quantity: -1 }, { variantId: 'cream', quantity: 999 }, { variantId: 'cream', quantity: 1 }]))
    expect(restoreCart()).toEqual([{ variantId: 'cream', quantity: 99 }])
    localStorage.setItem(CART_KEY, 'invalid JSON')
    expect(restoreCart()).toEqual([])
  })
})
