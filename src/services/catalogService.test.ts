import { describe, expect, it } from 'vitest'
import { books } from '../data/books'
import { seededOrders } from '../data/orders'
import {
  filterBooks,
  getBooksBySection,
  getPublishers,
  getRelatedBooks,
  isBrowsingAll,
  sortBooks,
} from './catalogService'

describe('filterBooks', () => {
  it('returns everything without filters', () => {
    expect(filterBooks({})).toHaveLength(books.length)
  })

  it('treats "All" as no filter', () => {
    expect(filterBooks({ category: 'All', language: 'All', format: 'All' })).toHaveLength(books.length)
  })

  it('filters by sidebar category', () => {
    const result = filterBooks({ category: 'Self-help' })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((b) => b.sidebarCategory === 'Self-help')).toBe(true)
  })

  it('searches title, author name and is case-insensitive', () => {
    expect(filterBooks({ search: 'FOCUS' }).map((b) => b.id)).toContain('art-of-focus')
    expect(filterBooks({ search: 'daniel reed' }).map((b) => b.id)).toEqual(['joy-of-minimalism'])
  })

  it('filters by language, format, publisher and author', () => {
    expect(filterBooks({ language: 'Hindi' }).every((b) => b.language === 'Hindi')).toBe(true)
    expect(filterBooks({ format: 'eBook' }).every((b) => b.format === 'eBook')).toBe(true)
    expect(filterBooks({ publisher: 'ABC Publishers' }).every((b) => b.publisher === 'ABC Publishers')).toBe(true)
    expect(filterBooks({ author: 'raj-patel' }).map((b) => b.id)).toEqual(['art-of-learning'])
  })

  it('filters by price range', () => {
    expect(filterBooks({ price: 'under-200' }).every((b) => b.price < 200)).toBe(true)
    expect(filterBooks({ price: '200-400' }).every((b) => b.price >= 200 && b.price <= 400)).toBe(true)
    expect(filterBooks({ price: 'over-400' }).every((b) => b.price > 400)).toBe(true)
  })

  it('combines filters and can return an empty list', () => {
    expect(filterBooks({ category: 'Romance', format: 'eBook' })).toEqual([])
  })
})

describe('sortBooks', () => {
  it('sorts by price ascending and descending without mutating the input', () => {
    const copy = [...books]
    const asc = sortBooks(books, 'price-asc').map((b) => b.price)
    expect(asc).toEqual([...asc].sort((a, b) => a - b))
    const desc = sortBooks(books, 'price-desc').map((b) => b.price)
    expect(desc).toEqual([...desc].sort((a, b) => b - a))
    expect(books).toEqual(copy)
  })

  it('sorts newest first', () => {
    const dates = sortBooks(books, 'newest').map((b) => b.publishedAt)
    expect(dates).toEqual([...dates].sort().reverse())
  })

  it('sorts by rating descending', () => {
    const ratings = sortBooks(books, 'rating').map((b) => b.rating)
    expect(ratings).toEqual([...ratings].sort((a, b) => b - a))
  })

  it('relevance puts landing sections before unsectioned books', () => {
    const sorted = sortBooks(books, 'relevance')
    expect(sorted[0].section).toBe('recommended')
    expect(sorted[sorted.length - 1].section).toBeNull()
  })
})

describe('related books, sections and helpers', () => {
  it('resolves related books and skips unknown ids', () => {
    const book = books.find((b) => b.id === 'joy-of-minimalism')!
    expect(getRelatedBooks(book).map((b) => b.id)).toEqual(book.relatedIds)
    expect(getRelatedBooks({ ...book, relatedIds: ['nope', 'art-of-focus'] }).map((b) => b.id)).toEqual(['art-of-focus'])
  })

  it('has three books in each landing section', () => {
    expect(getBooksBySection('recommended')).toHaveLength(3)
    expect(getBooksBySection('bestseller')).toHaveLength(3)
    expect(getBooksBySection('new')).toHaveLength(3)
  })

  it('lists unique publishers', () => {
    const publishers = getPublishers()
    expect(new Set(publishers).size).toBe(publishers.length)
  })

  it('detects when no filter is active', () => {
    expect(isBrowsingAll({})).toBe(true)
    expect(isBrowsingAll({ category: 'All', price: 'all' })).toBe(true)
    expect(isBrowsingAll({ search: 'x' })).toBe(false)
  })

  it('every related id points to an existing book', () => {
    const ids = new Set(books.map((b) => b.id))
    for (const book of books) {
      for (const id of book.relatedIds) expect(ids.has(id)).toBe(true)
    }
    for (const order of seededOrders) {
      for (const item of order.items) expect(ids.has(item.bookId)).toBe(true)
    }
  })
})
