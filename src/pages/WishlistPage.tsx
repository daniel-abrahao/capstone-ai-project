import { useMemo } from 'react'
import { Link } from 'react-router'
import { BookCard } from '../components/catalog/BookCard'
import { Breadcrumb } from '../components/layout/Breadcrumb'
import { Layout } from '../components/layout/Layout'
import { Button } from '../components/ui/Button'
import { books } from '../data/books'
import { useWishlist } from '../hooks'

export default function WishlistPage() {
  const { bookIds, toggleWishlist } = useWishlist()

  const wishlistedBooks = useMemo(
    () =>
      bookIds
        .map((id) => books.find((book) => book.id === id))
        .filter((book): book is (typeof books)[number] => book !== undefined),
    [bookIds],
  )

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-8">
        <div>
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'My Wishlist' }]} />
          <h1 className="text-2xl font-light text-text m-0">My Wishlist</h1>
        </div>

        {wishlistedBooks.length === 0 ? (
          <div className="bg-surface border border-border p-10 text-center space-y-4">
            <p className="text-base text-text m-0">Your wishlist is empty.</p>
            <p className="text-sm text-muted m-0">
              Add books to your wishlist from the book details page.
            </p>
            <Link
              to="/"
              className="inline-block bg-primary hover:bg-primary-hover text-white no-underline px-4 py-2.5 text-sm transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {wishlistedBooks.map((book) => (
              <div key={book.id} className="space-y-2">
                <BookCard book={book} />
                <Button
                  variant="ghost"
                  onClick={() => toggleWishlist(book.id)}
                  aria-label={`Remove ${book.title} from wishlist`}
                  className="w-full py-1.5 px-3 text-xs"
                >
                  Remove from Wishlist
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
