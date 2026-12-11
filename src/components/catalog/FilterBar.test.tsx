import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { FilterBar } from './FilterBar'

describe('FilterBar', () => {
  it('renders 5 filter controls and emits changes', () => {
    const onChange = vi.fn()
    render(
      <FilterBar
        values={{
          search: '',
          language: 'All',
          format: 'All',
          price: 'all',
          sort: 'relevance',
        }}
        onChange={onChange}
      />,
    )

    fireEvent.change(screen.getByPlaceholderText('Search you want to read here'), {
      target: { value: 'Minimalism' },
    })
    expect(onChange).toHaveBeenCalledWith({ search: 'Minimalism' })

    fireEvent.change(screen.getByLabelText('Language'), { target: { value: 'English' } })
    expect(onChange).toHaveBeenCalledWith({ language: 'English' })

    fireEvent.change(screen.getByLabelText('Format (Paperback, ebook etc)'), {
      target: { value: 'eBook' },
    })
    expect(onChange).toHaveBeenCalledWith({ format: 'eBook' })

    fireEvent.change(screen.getByLabelText('Price Range'), { target: { value: 'under-200' } })
    expect(onChange).toHaveBeenCalledWith({ price: 'under-200' })

    fireEvent.change(screen.getByLabelText('Sort by'), { target: { value: 'price-asc' } })
    expect(onChange).toHaveBeenCalledWith({ sort: 'price-asc' })
  })
})
