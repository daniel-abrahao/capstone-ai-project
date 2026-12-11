import { Fragment } from 'react'
import { Link } from 'react-router'
import { findAuthor } from '../../services/catalogService'
import type { Book } from '../../types'
import { deliveryDate } from '../../utils/deliveryDate'
import { formatCurrency } from '../../utils/formatCurrency'
import { BookCover } from '../ui/BookCover'
import { BookLink } from '../ui/BookLink'
import { QuantityStepper } from '../ui/QuantityStepper'

export type CartItemCardProps = {
  book: Book
  quantity: number
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

export function CartItemCard({
  book,
  quantity,
  onQuantityChange,
  onRemove,
}: CartItemCardProps) {
  const authorName = findAuthor(book.authorId)?.name ?? 'Unknown Author'

  return (
    <article className="bg-surface border border-border p-4 flex flex-col sm:flex-row gap-4">
      <Link to={`/product/${book.id}`} aria-label={book.title} className="no-underline shrink-0 self-start">
        <BookCover title={book.title} authorName={authorName} cover={book.cover} size="md" />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-base font-semibold m-0">
              <Link
                to={`/product/${book.id}`}
                className="text-text no-underline hover:text-link hover:underline"
              >
                {book.title}
              </Link>
            </h2>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${book.title}`}
              className="text-xs text-muted hover:text-danger bg-transparent border-0 p-1 shrink-0"
            >
              Remove
            </button>
          </div>

          <p className="text-xs text-muted m-0">
            by{' '}
            <BookLink to={`/?author=${encodeURIComponent(book.authorId)}`}>{authorName}</BookLink>
          </p>

          <p className="text-xs text-muted line-clamp-2 m-0">{book.description}</p>
          <p className="text-xs text-muted-2 m-0">{book.format}</p>
          <p className="text-xs text-muted m-0">
            {book.categories.map((cat, idx) => (
              <Fragment key={cat}>
                {idx > 0 && ', '}
                <BookLink to={`/?category=${encodeURIComponent(book.sidebarCategory)}`}>
                  {cat}
                </BookLink>
              </Fragment>
            ))}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
          <div>
            <p className="text-base font-bold text-text m-0">{formatCurrency(book.price)}</p>
            <p className="text-xs text-muted m-0">
              Delivery by <strong className="text-text font-semibold">{deliveryDate()}</strong>
            </p>
          </div>

          <QuantityStepper
            value={quantity}
            min={1}
            onChange={onQuantityChange}
            itemLabel={book.title}
          />
        </div>
      </div>
    </article>
  )
}
