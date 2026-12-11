import { act, renderHook } from '@testing-library/react'
import { useContext } from 'react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it } from 'vitest'
import { initialGiftPoints, seededOrders } from '../data/orders'
import { savedAddress } from '../data/savedAddress'
import type { Order } from '../types'
import { OrderContext } from './contexts'
import { OrderProvider } from './OrderContext'

function wrapper({ children }: { children: ReactNode }) {
  return <OrderProvider>{children}</OrderProvider>
}

function useOrderTest() {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('OrderContext missing')
  return ctx
}

const sampleOrder: Order = {
  id: 'ORD-1003',
  items: [{ bookId: 'joy-of-minimalism', quantity: 1, unitPrice: 149 }],
  address: savedAddress,
  paymentMethod: 'credit-card',
  subtotal: 149,
  tax: 18,
  discount: 50,
  giftPointsUsed: 50,
  total: 117,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('OrderContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('initializes with seeded orders and initial gift points', () => {
    const { result } = renderHook(() => useOrderTest(), { wrapper })
    expect(result.current.orders).toHaveLength(seededOrders.length)
    expect(result.current.giftPointsBalance).toBe(initialGiftPoints)
    expect(result.current.getOrderById('ORD-1001')).toBeDefined()
  })

  it('adds an order, deducts gift points, and persists to localStorage', () => {
    const { result, unmount } = renderHook(() => useOrderTest(), { wrapper })

    act(() => {
      result.current.addOrder(sampleOrder)
    })

    expect(result.current.orders[0].id).toBe('ORD-1003')
    expect(result.current.giftPointsBalance).toBe(initialGiftPoints - 50)
    expect(result.current.getOrderById('ORD-1003')).toEqual(sampleOrder)

    unmount()

    const { result: restored } = renderHook(() => useOrderTest(), { wrapper })
    expect(restored.current.orders[0].id).toBe('ORD-1003')
    expect(restored.current.giftPointsBalance).toBe(initialGiftPoints - 50)
  })
})
