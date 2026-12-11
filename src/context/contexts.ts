import { createContext } from 'react'
import type { CartItem, Order } from '../types'

export type CartContextValue = {
  items: CartItem[]
  count: number
  addItem: (bookId: string, quantity?: number) => void
  removeItem: (bookId: string) => void
  updateQuantity: (bookId: string, quantity: number) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export type OrderContextValue = {
  orders: Order[]
  giftPointsBalance: number
  addOrder: (order: Order) => void
  getOrderById: (id: string) => Order | undefined
}

export const OrderContext = createContext<OrderContextValue | null>(null)
