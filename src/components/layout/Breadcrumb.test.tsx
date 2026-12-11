import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { Breadcrumb } from './Breadcrumb'

describe('Breadcrumb', () => {
  it('renders links for intermediate items and plain text for the last item', () => {
    render(
      <MemoryRouter>
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Self Help', to: '/?category=Self-help' },
            { label: 'Joy of Minimalism' },
          ]}
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Self Help' })).toHaveAttribute(
      'href',
      '/?category=Self-help',
    )
    const current = screen.getByText('Joy of Minimalism')
    expect(current.tagName).toBe('SPAN')
    expect(current).toHaveAttribute('aria-current', 'page')
  })
})
