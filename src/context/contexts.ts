import { createContext } from 'react'
import type { Address, CartItem, Order } from '../types'
import type { Totals } from '../utils/calculateTotals'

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

export type WishlistContextValue = {
  bookIds: string[]
  isWishlisted: (bookId: string) => boolean
  toggleWishlist: (bookId: string) => void
}

export const WishlistContext = createContext<WishlistContextValue | null>(null)

export type CheckoutData = {
  address: Address
  couponCode: string
  couponDiscount: number
  giftPointsToRedeem: number
  totals: Totals
}

export type CheckoutContextValue = {
  address: Address | null
  couponCode: string
  couponDiscount: number
  giftPointsToRedeem: number
  totals: Totals | null
  setCheckoutData: (data: CheckoutData) => void
  clearCheckout: () => void
}

export const CheckoutContext = createContext<CheckoutContextValue | null>(null)
