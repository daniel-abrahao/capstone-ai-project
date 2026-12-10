import { describe, expect, it } from 'vitest'
import { seededOrders } from '../data/orders'
import { savedAddress } from '../data/savedAddress'
import { buildOrder, recommendBooks } from './orderService'

describe('recommendBooks', () => {
  it('prefers same category/author as past orders and excludes cart items', () => {
    const history = [{ ...seededOrders[0], items: [{ bookId: 'path-to-success', quantity: 1, unitPrice: 359 }] }]
    const ids = recommendBooks(history, ['art-of-learning']).map((b) => b.id)
    expect(ids).toHaveLength(3)
    expect(ids).not.toContain('art-of-learning')
    expect(ids.slice(0, 2)).toContain('joy-of-minimalism')
  })

  it('ranks the most-purchased category/author first', () => {
    expect(recommendBooks(seededOrders, [])[0].id).toBe('midnight-hour')
  })

  it('never recommends out-of-stock books', () => {
    const ids = recommendBooks([], [], 20).map((b) => b.id)
    expect(ids).not.toContain('home-kitchen')
  })

  it('falls back to top-rated books when there is no history', () => {
    const result = recommendBooks([], [], 3)
    expect(result).toHaveLength(3)
    expect(result.every((b) => b.rating >= 5)).toBe(true)
  })

  it('respects the limit', () => {
    expect(recommendBooks(seededOrders, [], 2)).toHaveLength(2)
  })
})

describe('buildOrder', () => {
  it('creates the next sequential id and an ISO timestamp', () => {
    const order = buildOrder(
      {
        items: [{ bookId: 'art-of-focus', quantity: 1, unitPrice: 399 }],
        address: savedAddress,
        paymentMethod: 'upi',
        subtotal: 399,
        tax: 48,
        discount: 0,
        giftPointsUsed: 0,
        total: 447,
      },
      seededOrders,
      new Date('2025-07-01T00:00:00.000Z'),
    )
    expect(order.id).toBe('ORD-1003')
    expect(order.createdAt).toBe('2025-07-01T00:00:00.000Z')
  })
})
