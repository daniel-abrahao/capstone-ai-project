import { books } from '../data/books'
import { seededOrders } from '../data/orders'
import type { Address, Book, Order, OrderItem, PaymentMethod } from '../types'
import { delay } from './delay'

export type NewOrderInput = {
  items: OrderItem[]
  address: Address
  paymentMethod: PaymentMethod
  subtotal: number
  tax: number
  discount: number
  giftPointsUsed: number
  total: number
}

export function buildOrder(input: NewOrderInput, existing: Order[], now: Date = new Date()): Order {
  const nextNumber = existing.reduce((max, order) => {
    const n = Number(order.id.replace('ORD-', ''))
    return Number.isFinite(n) ? Math.max(max, n) : max
  }, 1000) + 1

  return { ...input, id: `ORD-${nextNumber}`, createdAt: now.toISOString() }
}

export function recommendBooks(
  orders: Order[],
  excludeBookIds: string[] = [],
  limit = 3,
  source: Book[] = books,
): Book[] {
  const byId = new Map(source.map((book) => [book.id, book]))
  const purchased = new Set(orders.flatMap((order) => order.items.map((item) => item.bookId)))
  const excluded = new Set(excludeBookIds)

  const categoryWeight = new Map<string, number>()
  const authorWeight = new Map<string, number>()
  for (const order of orders) {
    for (const item of order.items) {
      const book = byId.get(item.bookId)
      if (!book) continue
      categoryWeight.set(book.sidebarCategory, (categoryWeight.get(book.sidebarCategory) ?? 0) + item.quantity)
      authorWeight.set(book.authorId, (authorWeight.get(book.authorId) ?? 0) + item.quantity)
    }
  }

  const candidates = source.filter((book) => !excluded.has(book.id) && book.stock > 0)

  const scored = candidates
    .map((book) => ({
      book,
      score:
        (categoryWeight.get(book.sidebarCategory) ?? 0) * 2 +
        (authorWeight.get(book.authorId) ?? 0) * 3 -
        (purchased.has(book.id) ? 1 : 0),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.book.rating - a.book.rating)
    .map((entry) => entry.book)

  if (scored.length >= limit) return scored.slice(0, limit)

  const fallback = candidates
    .filter((book) => !scored.includes(book))
    .sort((a, b) => b.rating - a.rating || b.copiesSold - a.copiesSold)

  return [...scored, ...fallback].slice(0, limit)
}

export function listSeededOrders(): Promise<Order[]> {
  return delay([...seededOrders])
}

export function createOrder(input: NewOrderInput, existing: Order[]): Promise<Order> {
  return delay(buildOrder(input, existing), 600)
}
