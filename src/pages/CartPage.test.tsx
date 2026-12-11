import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from '../context/CartContext'
import { CheckoutProvider } from '../context/CheckoutContext'
import { OrderProvider } from '../context/OrderContext'
import CartPage from './CartPage'

function renderCart() {
  return render(
    <OrderProvider>
      <CartProvider>
        <CheckoutProvider>
          <MemoryRouter initialEntries={['/cart']}>
            <Routes>
              <Route path="/cart" element={<CartPage />} />
              <Route path="/payment" element={<h1>Payment Route</h1>} />
            </Routes>
          </MemoryRouter>
        </CheckoutProvider>
      </CartProvider>
    </OrderProvider>,
  )
}

describe('CartPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows empty state when cart has no items', () => {
    renderCart()
    expect(screen.getByText('Your shopping cart is empty.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse Catalogue' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('heading', { name: 'Recommended for you' })).toBeInTheDocument()
  })

  it('applies coupon, redeems gift points, validates address, and navigates to payment', () => {
    localStorage.setItem(
      'book-worm:cart',
      JSON.stringify([
        { bookId: 'joy-of-minimalism', quantity: 1 },
        { bookId: 'path-to-success', quantity: 1 },
      ]),
    )
    renderCart()

    expect(screen.getByText('Price (2 items)')).toBeInTheDocument()
    expect(screen.getByTestId('cart-total-amount')).toHaveTextContent('₹569')

    // Apply coupon BOOK100
    fireEvent.change(screen.getByLabelText(/Apply Coupon/i), { target: { value: 'BOOK100' } })
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    expect(screen.getByText(/Coupon BOOK100 applied/)).toBeInTheDocument()
    expect(screen.getByTestId('cart-total-amount')).toHaveTextContent('₹469')

    // Redeem 69 gift points
    fireEvent.change(screen.getByLabelText('Redeem Gift Points'), { target: { value: '69' } })
    expect(screen.getByTestId('cart-total-amount')).toHaveTextContent('₹400')

    // Pay Now without address shows validation errors
    fireEvent.click(screen.getByRole('button', { name: 'Pay Now' }))
    expect(screen.getByText('First name is required')).toBeInTheDocument()

    // Use saved address and Pay Now
    fireEvent.click(screen.getByLabelText('Use Saved Address'))
    fireEvent.click(screen.getByRole('button', { name: 'Pay Now' }))
    expect(screen.getByRole('heading', { name: 'Payment Route' })).toBeInTheDocument()
  })
})
