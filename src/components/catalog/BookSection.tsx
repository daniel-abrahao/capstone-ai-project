import type { Book } from '../../types'
import { BookCard } from './BookCard'

export type BookSectionProps = {
  title: string
  books: Book[]
}

export function BookSection({ title, books }: BookSectionProps) {
  if (books.length === 0) return null

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-normal text-text m-0">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  )
}
