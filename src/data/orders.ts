import type { Order } from '../types'
import { savedAddress } from './savedAddress'

export const seededOrders: Order[] = [
  {
    id: 'ORD-1001',
    items: [
      { bookId: 'art-of-focus', quantity: 1, unitPrice: 399 },
      { bookId: 'path-to-success', quantity: 1, unitPrice: 359 },
    ],
    address: savedAddress,
    paymentMethod: 'credit-card',
    subtotal: 758,
    tax: 91,
    discount: 0,
    giftPointsUsed: 0,
    total: 849,
    createdAt: '2025-05-12T10:30:00.000Z',
  },
  {
    id: 'ORD-1002',
    items: [{ bookId: 'midnight-hour', quantity: 2, unitPrice: 299 }],
    address: savedAddress,
    paymentMethod: 'upi',
    subtotal: 598,
    tax: 72,
    discount: 100,
    giftPointsUsed: 50,
    total: 520,
    createdAt: '2025-06-03T16:45:00.000Z',
  },
]

export const initialGiftPoints = 200
