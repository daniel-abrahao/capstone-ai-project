import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from '../../context/CartContext'
import { books } from '../../data/books'
import { useCart } from '../../hooks'
import { BookCard } from './BookCard'

function CartCountProbe() {
  const { count } = useCart()
  return <span data-testid="count">{count}</span>
}

describe('BookCard', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders book details, links, and adds item to cart', () => {
    const book = books[0]
    render(
      <CartProvider>
        <MemoryRouter>
          <CartCountProbe />
          <BookCard book={book} />
        </MemoryRouter>
      </CartProvider>,
    )

    expect(screen.getByRole('heading', { name: book.title })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Arjun Patel' })).toHaveAttribute(
      'href',
      `/?author=${book.authorId}`,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Add to Cart' }))
    expect(screen.getByTestId('count')).toHaveTextContent('1')
  })

  it('shows Out of stock badge and disables Add to Cart when stock is 0', () => {
    const outOfStockBook = { ...books[0], stock: 0 }
    render(
      <CartProvider>
        <MemoryRouter>
          <BookCard book={outOfStockBook} />
        </MemoryRouter>
      </CartProvider>,
    )

    expect(screen.getByText('Out of stock')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Unavailable' })).toBeDisabled()
  })
})
