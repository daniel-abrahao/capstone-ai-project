import { Fragment } from 'react'
import { Link } from 'react-router'
import { useCart } from '../../hooks'
import { findAuthor } from '../../services/catalogService'
import type { Book } from '../../types'
import { deliveryDate } from '../../utils/deliveryDate'
import { formatCurrency } from '../../utils/formatCurrency'
import { BookCover } from '../ui/BookCover'
import { BookLink } from '../ui/BookLink'
import { Button } from '../ui/Button'

export type BookCardProps = {
  book: Book
  showAddToCart?: boolean
}

export function BookCard({ book, showAddToCart = true }: BookCardProps) {
  const { addItem } = useCart()
  const authorName = findAuthor(book.authorId)?.name ?? 'Unknown Author'
  const outOfStock = book.stock <= 0

  return (
    <article className="bg-surface border border-border p-3 flex gap-3.5 h-full">
      <Link
        to={`/product/${book.id}`}
        aria-label={book.title}
        className="no-underline shrink-0 self-start"
      >
        <BookCover title={book.title} authorName={authorName} cover={book.cover} size="md" />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold leading-snug m-0">
              <Link
                to={`/product/${book.id}`}
                className="text-text no-underline hover:text-link hover:underline"
              >
                {book.title}
              </Link>
            </h3>
            {outOfStock && (
              <span className="shrink-0 text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-danger text-white font-semibold">
                Out of stock
              </span>
            )}
          </div>

          <p className="text-xs text-muted m-0">
            by{' '}
            <BookLink to={`/?author=${encodeURIComponent(book.authorId)}`}>{authorName}</BookLink>
          </p>

          <p className="text-xs text-muted line-clamp-2 m-0">{book.description}</p>

          <p className="text-xs text-muted-2 m-0">{book.format}</p>

          <p className="text-xs text-muted m-0 truncate">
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

        <div className="space-y-1.5 pt-1">
          <p className="text-base font-bold text-text m-0">{formatCurrency(book.price)}</p>
          <p className="text-xs text-muted m-0">
            Delivery by <strong className="text-text font-semibold">{deliveryDate()}</strong>
          </p>
          {showAddToCart && (
            <Button
              variant="primary"
              disabled={outOfStock}
              onClick={() => addItem(book.id, 1)}
              className="w-full py-1.5 px-3 text-xs mt-1"
            >
              {outOfStock ? 'Unavailable' : 'Add to Cart'}
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}
