import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { categories } from '../../data/categories'
import { CategorySidebar } from './CategorySidebar'

describe('CategorySidebar', () => {
  it('renders all 20 categories and highlights the active one', () => {
    const onSelect = vi.fn()
    render(<CategorySidebar activeCategory="Mystery" onSelectCategory={onSelect} />)

    for (const cat of categories) {
      expect(screen.getByRole('button', { name: cat })).toBeInTheDocument()
    }

    expect(screen.getByRole('button', { name: 'Mystery' })).toHaveAttribute('aria-current', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Self-help' }))
    expect(onSelect).toHaveBeenCalledWith('Self-help')
  })
})
