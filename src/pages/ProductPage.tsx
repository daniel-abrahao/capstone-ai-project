import { useState } from 'react'
import { useParams } from 'react-router'
import { Breadcrumb } from '../components/layout/Breadcrumb'
import { Layout } from '../components/layout/Layout'
import { AuthorBio } from '../components/product/AuthorBio'
import { ProductInfo } from '../components/product/ProductInfo'
import { RelatedReads } from '../components/product/RelatedReads'
import { ReviewForm } from '../components/product/ReviewForm'
import { ReviewList } from '../components/product/ReviewList'
import { books } from '../data/books'
import { reviews as seededReviews } from '../data/reviews'
import { findAuthor, getRelatedBooks } from '../services/catalogService'
import type { Review } from '../types'
import NotFoundPage from './NotFoundPage'

const REVIEWS_STORAGE_KEY = 'book-worm:reviews'

function loadCustomReviews(): Review[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Review[]) : []
  } catch {
    return []
  }
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const book = books.find((b) => b.id === id)

  const [customReviews, setCustomReviews] = useState<Review[]>(loadCustomReviews)

  if (!book) {
    return <NotFoundPage />
  }

  const author = findAuthor(book.authorId)
  const related = getRelatedBooks(book)
  const bookReviews = [
    ...customReviews.filter((r) => r.bookId === book.id),
    ...seededReviews.filter((r) => r.bookId === book.id),
  ]

  const handleAddReview = ({ text, rating }: { text: string; rating: number }) => {
    const nextReview: Review = {
      id: `rev-${Date.now()}`,
      bookId: book.id,
      author: 'Reader',
      text,
      rating,
    }
    const updated = [nextReview, ...customReviews]
    setCustomReviews(updated)
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage quota errors
    }
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            {
              label: book.sidebarCategory,
              to: `/?category=${encodeURIComponent(book.sidebarCategory)}`,
            },
            { label: book.title },
          ]}
        />

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 min-w-0 space-y-8">
            <ProductInfo book={book} author={author} />
            <AuthorBio author={author} />

            <section aria-labelledby="reviews-heading" className="space-y-4 pt-6 border-t border-border">
              <h2 id="reviews-heading" className="text-lg font-normal text-text m-0">
                Reviews
              </h2>
              <ReviewForm onSubmit={handleAddReview} />
              <ReviewList reviews={bookReviews} />
            </section>
          </div>

          <div className="w-full lg:w-80 xl:w-96 shrink-0 lg:border-l lg:border-border lg:pl-6">
            <RelatedReads books={related} />
          </div>
        </div>
      </div>
    </Layout>
  )
}
