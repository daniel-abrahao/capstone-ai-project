import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from '../context/CartContext'
import { WishlistProvider } from '../context/WishlistContext'
import { books } from '../data/books'
import WishlistPage from './WishlistPage'

function renderPage() {
  render(
    <CartProvider>
      <WishlistProvider>
        <MemoryRouter>
          <WishlistPage />
        </MemoryRouter>
      </WishlistProvider>
    </CartProvider>,
  )
}

describe('WishlistPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders empty state when nothing is wishlisted', () => {
    renderPage()
    expect(screen.getByText('Your wishlist is empty.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse Catalogue' })).toHaveAttribute('href', '/')
  })

  it('lists wishlisted books and allows removing them', () => {
    const book = books[0]
    localStorage.setItem('book-worm:wishlist', JSON.stringify([book.id]))
    renderPage()

    expect(screen.getByRole('heading', { name: book.title })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: `Remove ${book.title} from wishlist` }))
    expect(screen.getByText('Your wishlist is empty.')).toBeInTheDocument()
  })
})
