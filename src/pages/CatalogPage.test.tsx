import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from '../context/CartContext'
import CatalogPage from './CatalogPage'

function renderCatalog(initialEntry = '/') {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <CatalogPage />
      </MemoryRouter>
    </CartProvider>,
  )
}

describe('CatalogPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows Recommended, Bestsellers, and New Launches when browsing All', () => {
    renderCatalog()
    expect(screen.getByRole('heading', { name: 'Recommended for You' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Bestsellers this Month' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'New Launches' })).toBeInTheDocument()
  })

  it('filters by category and displays active filter chip with clear', () => {
    renderCatalog('/?category=Mystery')
    expect(screen.getByText('Category: Mystery')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Recommended for You' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Results \(/ })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Clear Category: Mystery' }))
    expect(screen.getByRole('heading', { name: 'Recommended for You' })).toBeInTheDocument()
  })

  it('supports publisher filter chip and empty results state', () => {
    renderCatalog('/?publisher=ABC%20Publishers&q=nonexistent-xyz-book')
    expect(screen.getByText('Publisher: ABC Publishers')).toBeInTheDocument()
    expect(screen.getByText('No books match your current filters.')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(screen.getByRole('heading', { name: 'Recommended for You' })).toBeInTheDocument()
  })
})
