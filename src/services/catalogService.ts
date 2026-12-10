import { authors } from '../data/authors'
import { books } from '../data/books'
import type { Author, Book, BookFormat, BookSection } from '../types'
import { delay } from './delay'

export type PriceRange = 'all' | 'under-200' | '200-400' | 'over-400'

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'newest' | 'rating'

export type BookFilters = {
  category?: string
  search?: string
  language?: string
  format?: BookFormat | 'All'
  price?: PriceRange
  publisher?: string
  author?: string
}

export const priceRangeOptions: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'under-200', label: 'Under ₹200' },
  { value: '200-400', label: '₹200 - ₹400' },
  { value: 'over-400', label: 'Over ₹400' },
]

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Rating' },
]

export const formatOptions: (BookFormat | 'All')[] = ['All', 'Paperback', 'Hard Cover', 'eBook']

const sectionOrder: Record<BookSection, number> = { recommended: 0, bestseller: 1, new: 2 }

function matchesPrice(price: number, range: PriceRange): boolean {
  switch (range) {
    case 'under-200':
      return price < 200
    case '200-400':
      return price >= 200 && price <= 400
    case 'over-400':
      return price > 400
    default:
      return true
  }
}

function isActive(value: string | undefined): value is string {
  return value !== undefined && value !== '' && value !== 'All'
}

export function findAuthor(authorId: string, source: Author[] = authors): Author | undefined {
  return source.find((author) => author.id === authorId)
}

export function filterBooks(
  filters: BookFilters,
  source: Book[] = books,
  authorSource: Author[] = authors,
): Book[] {
  const query = filters.search?.trim().toLowerCase() ?? ''

  return source.filter((book) => {
    if (isActive(filters.category) && book.sidebarCategory !== filters.category) return false
    if (isActive(filters.language) && book.language !== filters.language) return false
    if (isActive(filters.format) && book.format !== filters.format) return false
    if (filters.price && !matchesPrice(book.price, filters.price)) return false
    if (filters.publisher && book.publisher !== filters.publisher) return false
    if (filters.author && book.authorId !== filters.author) return false

    if (query) {
      const authorName = findAuthor(book.authorId, authorSource)?.name ?? ''
      const haystack = `${book.title} ${authorName} ${book.description} ${book.categories.join(' ')}`
      if (!haystack.toLowerCase().includes(query)) return false
    }
    return true
  })
}

export function sortBooks(list: Book[], sort: SortOption = 'relevance'): Book[] {
  const sorted = [...list]
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'newest':
      return sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating || b.copiesSold - a.copiesSold)
    default:
      return sorted.sort((a, b) => {
        const sa = a.section ? sectionOrder[a.section] : 3
        const sb = b.section ? sectionOrder[b.section] : 3
        return sa - sb || b.copiesSold - a.copiesSold
      })
  }
}

export function getRelatedBooks(book: Book, source: Book[] = books): Book[] {
  return book.relatedIds
    .map((id) => source.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is Book => candidate !== undefined)
}

export function getBooksBySection(section: BookSection, source: Book[] = books): Book[] {
  return source.filter((book) => book.section === section)
}

export function getPublishers(source: Book[] = books): string[] {
  return [...new Set(source.map((book) => book.publisher))].sort()
}

export function getLanguages(source: Book[] = books): string[] {
  return ['All', ...new Set(source.map((book) => book.language))]
}

export function isBrowsingAll(filters: BookFilters): boolean {
  return (
    !isActive(filters.category) &&
    !filters.search?.trim() &&
    !isActive(filters.language) &&
    !isActive(filters.format) &&
    (!filters.price || filters.price === 'all') &&
    !filters.publisher &&
    !filters.author
  )
}

export function listBooks(filters: BookFilters = {}, sort: SortOption = 'relevance'): Promise<Book[]> {
  return delay(sortBooks(filterBooks(filters), sort))
}

export function getBookById(id: string): Promise<Book | undefined> {
  return delay(books.find((book) => book.id === id))
}

export function getAuthorById(id: string): Promise<Author | undefined> {
  return delay(findAuthor(id))
}

export function listRelatedBooks(bookId: string): Promise<Book[]> {
  const book = books.find((candidate) => candidate.id === bookId)
  return delay(book ? getRelatedBooks(book) : [])
}

export function listSection(section: BookSection): Promise<Book[]> {
  return delay(getBooksBySection(section))
}
