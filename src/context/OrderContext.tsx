import { useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import { initialGiftPoints, seededOrders } from '../data/orders'
import type { Order } from '../types'
import { OrderContext } from './contexts'
import type { OrderContextValue } from './contexts'

const STORAGE_KEY = 'book-worm:orders'

type OrderState = {
  orders: Order[]
  giftPointsBalance: number
}

type OrderAction = { type: 'ADD_ORDER'; order: Order }

function loadOrderState(): OrderState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { orders: [...seededOrders], giftPointsBalance: initialGiftPoints }
    }
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      Array.isArray((parsed as OrderState).orders) &&
      typeof (parsed as OrderState).giftPointsBalance === 'number'
    ) {
      return parsed as OrderState
    }
  } catch {
    // Fall back to seeded state
  }
  return { orders: [...seededOrders], giftPointsBalance: initialGiftPoints }
}

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case 'ADD_ORDER': {
      const nextBalance = Math.max(state.giftPointsBalance - action.order.giftPointsUsed, 0)
      return {
        orders: [action.order, ...state.orders],
        giftPointsBalance: nextBalance,
      }
    }
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, undefined, loadOrderState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state])

  const value = useMemo<OrderContextValue>(
    () => ({
      orders: state.orders,
      giftPointsBalance: state.giftPointsBalance,
      addOrder: (order) => dispatch({ type: 'ADD_ORDER', order }),
      getOrderById: (id) => state.orders.find((o) => o.id === id),
    }),
    [state],
  )

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}
