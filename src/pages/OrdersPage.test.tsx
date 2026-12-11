import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CartProvider } from '../context/CartContext'
import { OrderContext } from '../context/contexts'
import { OrderProvider } from '../context/OrderContext'
import { useCart } from '../hooks'
import OrdersPage from './OrdersPage'

function CartBadgeProbe() {
  const { count } = useCart()
  return <span data-testid="cart-count">{count}</span>
}

describe('OrdersPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('lists seeded orders and adds items to cart on Buy it again', () => {
    render(
      <OrderProvider>
        <CartProvider>
          <MemoryRouter>
            <CartBadgeProbe />
            <OrdersPage />
          </MemoryRouter>
        </CartProvider>
      </OrderProvider>,
    )

    expect(screen.getByText('ORD-1001')).toBeInTheDocument()
    expect(screen.getByText('ORD-1002')).toBeInTheDocument()

    const buttons = screen.getAllByRole('button', { name: 'Buy it again' })
    fireEvent.click(buttons[0])
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2')
  })

  it('renders empty state when there are no orders', () => {
    render(
      <OrderContext.Provider
        value={{
          orders: [],
          giftPointsBalance: 200,
          addOrder: vi.fn(),
          getOrderById: () => undefined,
        }}
      >
        <CartProvider>
          <MemoryRouter>
            <OrdersPage />
          </MemoryRouter>
        </CartProvider>
      </OrderContext.Provider>,
    )

    expect(screen.getByText('You have not placed any orders yet.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse Catalogue' })).toHaveAttribute('href', '/')
  })
})
