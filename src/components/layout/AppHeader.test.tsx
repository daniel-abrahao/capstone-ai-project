import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from '../../context/CartContext'
import { AppHeader } from './AppHeader'

describe('AppHeader', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders brand, navigation links and hides cart badge when empty', () => {
    render(
      <CartProvider>
        <MemoryRouter>
          <AppHeader />
        </MemoryRouter>
      </CartProvider>,
    )

    expect(screen.getByRole('link', { name: /Book Worm/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'My Orders' })).toHaveAttribute('href', '/orders')
    expect(screen.getByRole('link', { name: 'My Wishlist' })).toHaveAttribute('href', '/wishlist')
    expect(screen.getByRole('link', { name: 'My Writers' })).toHaveAttribute('href', '/writers')
    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument()
  })

  it('shows cart badge with total item count', () => {
    localStorage.setItem(
      'book-worm:cart',
      JSON.stringify([{ bookId: 'joy-of-minimalism', quantity: 3 }]),
    )
    render(
      <CartProvider>
        <MemoryRouter>
          <AppHeader />
        </MemoryRouter>
      </CartProvider>,
    )

    expect(screen.getByTestId('cart-badge')).toHaveTextContent('3')
  })
})
