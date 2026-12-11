import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { BookCover } from './BookCover'
import { Button } from './Button'
import { Field, Select } from './Field'
import { QuantityStepper } from './QuantityStepper'
import { StarRating } from './StarRating'

describe('UI primitives', () => {
  it('renders Button with label and optional icon', () => {
    render(
      <Button variant="primary" icon={<span data-testid="btn-icon">+</span>}>
        Add to Cart
      </Button>,
    )
    expect(screen.getByRole('button', { name: /Add to Cart/i })).toBeInTheDocument()
    expect(screen.getByTestId('btn-icon')).toBeInTheDocument()
  })

  it('renders Field and Select with label and error', () => {
    render(
      <div>
        <Field label="First Name" error="Required" />
        <Select label="Country">
          <option value="India">India</option>
        </Select>
      </div>,
    )
    const input = screen.getByLabelText('First Name')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Required')
    expect(screen.getByLabelText('Country')).toHaveValue('India')
  })

  it('handles QuantityStepper increment and decrement with min bound', () => {
    const onChange = vi.fn()
    render(<QuantityStepper value={1} min={1} onChange={onChange} itemLabel="book" />)

    const dec = screen.getByRole('button', { name: 'Decrease book' })
    const inc = screen.getByRole('button', { name: 'Increase book' })
    expect(dec).toBeDisabled()

    fireEvent.click(inc)
    expect(onChange).toHaveBeenCalledWith(2)
  })

  it('supports display and interactive modes in StarRating', () => {
    const { rerender } = render(<StarRating value={4} />)
    expect(screen.getByRole('img', { name: '4 out of 5 stars' })).toBeInTheDocument()

    const onChange = vi.fn()
    rerender(<StarRating value={3} onChange={onChange} />)
    fireEvent.click(screen.getByRole('radio', { name: '5 stars' }))
    expect(onChange).toHaveBeenCalledWith(5)
  })

  it('renders BookCover front and back', () => {
    const { rerender } = render(
      <BookCover
        title="Joy of Minimalism"
        authorName="Daniel Reed"
        cover={{ bg: '#1e3a5f', fg: '#ffffff', subtitle: 'Simple Living' }}
      />,
    )
    expect(screen.getByText('Joy of Minimalism')).toBeInTheDocument()
    expect(screen.getByText('Daniel Reed')).toBeInTheDocument()

    rerender(
      <BookCover
        title="Joy of Minimalism"
        authorName="Daniel Reed"
        cover={{ bg: '#1e3a5f', fg: '#ffffff' }}
        description="A calm guide."
        side="back"
      />,
    )
    expect(screen.getByText('A calm guide.')).toBeInTheDocument()
  })
})
