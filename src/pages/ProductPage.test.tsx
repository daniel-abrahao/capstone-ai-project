import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from '../context/CartContext'
import { WishlistProvider } from '../context/WishlistContext'
import ProductPage from './ProductPage'

function renderProduct(path: string) {
  return render(
    <CartProvider>
      <WishlistProvider>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/product/:id" element={<ProductPage />} />
          </Routes>
        </MemoryRouter>
      </WishlistProvider>
    </CartProvider>,
  )
}

describe('ProductPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders product details, author bio, related reads, and supports cart/wishlist/reviews', () => {
    renderProduct('/product/joy-of-minimalism')

    expect(screen.getByRole('heading', { name: 'Joy of Minimalism' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'About the writer' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Related Reads' })).toBeInTheDocument()

    // Add to Cart feedback
    fireEvent.click(screen.getAllByRole('button', { name: 'Add to Cart' })[0])
    expect(screen.getByRole('button', { name: 'Added to Cart' })).toBeInTheDocument()

    // Wishlist toggle
    const wishlistBtn = screen.getByRole('button', { name: 'Add to Wishlist' })
    fireEvent.click(wishlistBtn)
    expect(screen.getByRole('button', { name: 'In Wishlist' })).toBeInTheDocument()

    // Review form validation & submission
    const submitBtn = screen.getByRole('button', { name: 'Submit' })
    expect(submitBtn).toBeDisabled()

    fireEvent.change(screen.getByLabelText('Leave Your Review'), {
      target: { value: 'Calm and practical!' },
    })
    fireEvent.click(screen.getByRole('radio', { name: '5 stars' }))
    expect(submitBtn).not.toBeDisabled()

    fireEvent.click(submitBtn)
    expect(screen.getByText('Calm and practical!')).toBeInTheDocument()
  })

  it('renders NotFoundPage for unknown book id', () => {
    renderProduct('/product/does-not-exist')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})
