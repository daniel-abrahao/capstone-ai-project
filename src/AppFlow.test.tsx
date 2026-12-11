import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('End-to-end bookstore flow', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  it('completes browse -> product -> cart -> payment -> success -> orders -> buy again', async () => {
    render(<App />)

    // 1. Catalogue
    expect(screen.getByRole('heading', { name: 'Recommended for You' })).toBeInTheDocument()

    // 2. Open Product page
    fireEvent.click(screen.getAllByRole('link', { name: 'Joy of Minimalism' })[0])
    expect(screen.getByRole('heading', { name: 'About the writer' })).toBeInTheDocument()

    // 3. Add to Cart
    fireEvent.click(screen.getAllByRole('button', { name: 'Add to Cart' })[0])
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('1')

    // 4. Navigate to Cart
    fireEvent.click(screen.getByRole('link', { name: /Shopping cart/i }))
    expect(screen.getByRole('heading', { name: 'Shopping Cart' })).toBeInTheDocument()

    // 5. Use Saved Address & apply coupon
    fireEvent.click(screen.getByLabelText('Use Saved Address'))
    fireEvent.change(screen.getByLabelText(/Apply Coupon/i), { target: { value: 'BOOK100' } })
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pay Now' }))

    // 6. Payment page
    expect(screen.getByRole('heading', { name: 'Complete Payment' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: 'Wallet' }))
    fireEvent.change(screen.getByLabelText('Select Wallet'), { target: { value: 'Paytm' } })
    fireEvent.click(screen.getByRole('button', { name: 'Pay Now' }))

    // 7. Order success
    await waitFor(
      () => {
        expect(screen.getByRole('status')).toHaveTextContent(
          'Your purchase of the following reads is successful',
        )
      },
      { timeout: 2000 },
    )
    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument()

    // 8. Continue shopping & visit My Orders
    fireEvent.click(screen.getByRole('button', { name: 'Continue your Shopping' }))
    expect(screen.getByRole('heading', { name: 'Recommended for You' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'My Orders' }))
    expect(screen.getByRole('heading', { name: 'My Orders' })).toBeInTheDocument()
    expect(screen.getByText('ORD-1003')).toBeInTheDocument()

    // 9. Buy it again
    fireEvent.click(screen.getAllByRole('button', { name: 'Buy it again' })[0])
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('1')
  })
})
