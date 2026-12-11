import type { Book } from '../../types'
import { BookCard } from '../catalog/BookCard'

export function RelatedReads({ books }: { books: Book[] }) {
  if (books.length === 0) return null

  return (
    <aside aria-label="Related Reads" className="space-y-4">
      <h2 className="text-lg font-normal text-text m-0">Related Reads</h2>
      <div className="flex flex-col gap-4">
        {books.slice(0, 3).map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </aside>
  )
}
