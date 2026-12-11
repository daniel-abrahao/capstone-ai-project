import { Fragment, useState } from 'react'
import { useCart, useWishlist } from '../../hooks'
import type { Author, Book } from '../../types'
import { deliveryDate } from '../../utils/deliveryDate'
import { formatCurrency } from '../../utils/formatCurrency'
import { BookCover } from '../ui/BookCover'
import { BookLink } from '../ui/BookLink'
import { Button } from '../ui/Button'
import { StarRating } from '../ui/StarRating'

export type ProductInfoProps = {
  book: Book
  author?: Author
}

export function ProductInfo({ book, author }: ProductInfoProps) {
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const [addedFeedback, setAddedFeedback] = useState(false)

  const authorName = author?.name ?? 'Unknown Author'
  const wishlisted = isWishlisted(book.id)
  const outOfStock = book.stock <= 0

  const handleAddToCart = () => {
    addItem(book.id, 1)
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1800)
  }

  return (
    <section className="flex flex-col xl:flex-row gap-6">
      <div className="flex gap-3 shrink-0">
        <BookCover
          title={book.title}
          authorName={authorName}
          cover={book.cover}
          size="lg"
          side="front"
        />
        <BookCover
          title={book.title}
          authorName={authorName}
          cover={book.cover}
          description={book.description}
          size="lg"
          side="back"
        />
      </div>

      <div className="flex-1 min-w-0 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h1 className="text-2xl font-light text-text m-0">{book.title}</h1>
          {outOfStock && (
            <span className="shrink-0 text-xs uppercase tracking-wider px-2 py-1 bg-danger text-white font-semibold">
              Out of stock
            </span>
          )}
        </div>

        <p className="text-sm text-muted m-0">
          by{' '}
          <BookLink to={`/?author=${encodeURIComponent(book.authorId)}`}>{authorName}</BookLink>
        </p>

        <p className="text-sm text-muted leading-relaxed m-0">{book.description}</p>

        <p className="text-xs text-muted m-0">
          Published by:{' '}
          <BookLink to={`/?publisher=${encodeURIComponent(book.publisher)}`}>
            {book.publisher}
          </BookLink>
        </p>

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

        <p className="text-2xl font-bold text-text pt-1 m-0">{formatCurrency(book.price)}</p>

        <p className="text-xs text-muted m-0">
          Delivery by <strong className="text-text font-semibold">{deliveryDate()}</strong>
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            variant="primary"
            disabled={outOfStock}
            onClick={handleAddToCart}
            className="min-w-44"
            icon={
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            }
          >
            {outOfStock ? 'Out of Stock' : addedFeedback ? 'Added to Cart' : 'Add to Cart'}
          </Button>

          <Button
            variant="secondary"
            onClick={() => toggleWishlist(book.id)}
            aria-pressed={wishlisted}
            className="min-w-44"
            icon={
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill={wishlisted ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            }
          >
            {wishlisted ? 'In Wishlist' : 'Add to Wishlist'}
          </Button>
        </div>

        <dl className="grid grid-cols-3 gap-4 pt-4 border-t border-border text-xs m-0">
          <div>
            <dt className="text-muted-2 mb-1">Language</dt>
            <dd className="text-text m-0 font-semibold">{book.language}</dd>
          </div>
          <div>
            <dt className="text-muted-2 mb-1">Rating</dt>
            <dd className="m-0">
              <StarRating value={book.rating} size="sm" />
            </dd>
          </div>
          <div>
            <dt className="text-muted-2 mb-1">Sells</dt>
            <dd className="text-text m-0 font-semibold">{book.copiesSold} copies sold</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
