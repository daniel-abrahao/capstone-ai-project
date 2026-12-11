import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from '../context/CartContext'
import { OrderProvider } from '../context/OrderContext'
import OrderSuccessPage from './OrderSuccessPage'

function renderSuccess(path: string) {
  return render(
    <OrderProvider>
      <CartProvider>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/" element={<h1>Catalogue Home</h1>} />
            <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
          </Routes>
        </MemoryRouter>
      </CartProvider>
    </OrderProvider>,
  )
}

describe('OrderSuccessPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders purchased books and navigates home on Continue your Shopping', () => {
    renderSuccess('/order-success/ORD-1001')

    expect(screen.getByRole('status')).toHaveTextContent(
      'Your purchase of the following reads is successful',
    )
    expect(screen.getByRole('heading', { name: 'The Art of Focus' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'The Path to Success' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Continue your Shopping' }))
    expect(screen.getByRole('heading', { name: 'Catalogue Home' })).toBeInTheDocument()
  })

  it('redirects to home when order id does not exist', () => {
    renderSuccess('/order-success/ORD-9999')
    expect(screen.getByRole('heading', { name: 'Catalogue Home' })).toBeInTheDocument()
  })
})
