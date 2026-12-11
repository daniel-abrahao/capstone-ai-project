import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CartProvider } from '../context/CartContext'
import { CheckoutContext } from '../context/contexts'
import { OrderProvider } from '../context/OrderContext'
import { savedAddress } from '../data/savedAddress'
import { calculateTotals } from '../utils/calculateTotals'
import PaymentPage from './PaymentPage'

function renderPayment(seedCheckout = true) {
  const checkoutValue = seedCheckout
    ? {
        address: savedAddress,
        couponCode: 'BOOK100',
        couponDiscount: 100,
        giftPointsToRedeem: 0,
        totals: calculateTotals({ subtotal: 508, couponDiscount: 100 }),
        setCheckoutData: vi.fn(),
        clearCheckout: vi.fn(),
      }
    : {
        address: null,
        couponCode: '',
        couponDiscount: 0,
        giftPointsToRedeem: 0,
        totals: null,
        setCheckoutData: vi.fn(),
        clearCheckout: vi.fn(),
      }

  return render(
    <OrderProvider>
      <CartProvider>
        <CheckoutContext.Provider value={checkoutValue}>
          <MemoryRouter initialEntries={['/payment']}>
            <Routes>
              <Route path="/cart" element={<h1>Cart Redirect</h1>} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/order-success/:orderId" element={<h1>Order Success Route</h1>} />
            </Routes>
          </MemoryRouter>
        </CheckoutContext.Provider>
      </CartProvider>
    </OrderProvider>,
  )
}

describe('PaymentPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('redirects to /cart when cart is empty or checkout is missing', () => {
    renderPayment(false)
    expect(screen.getByRole('heading', { name: 'Cart Redirect' })).toBeInTheDocument()
  })

  it('validates payment method and completes order on success', async () => {
    localStorage.setItem(
      'book-worm:cart',
      JSON.stringify([{ bookId: 'joy-of-minimalism', quantity: 1 }]),
    )
    renderPayment(true)

    expect(screen.getByRole('heading', { name: 'Complete Payment' })).toBeInTheDocument()
    expect(screen.getByText(/Payable Amount:/)).toBeInTheDocument()

    // Switch to UPI and test validation + success
    fireEvent.click(screen.getByRole('tab', { name: 'UPI' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pay Now' }))
    expect(screen.getByText('UPI id is required')).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('UPI ID'), { target: { value: 'ravi@upi' } })
    fireEvent.click(screen.getByRole('button', { name: 'Pay Now' }))

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'Order Success Route' })).toBeInTheDocument()
      },
      { timeout: 2000 },
    )
  })
})
