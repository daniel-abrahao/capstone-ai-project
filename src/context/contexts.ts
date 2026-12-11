import { createContext } from 'react'
import type { CartItem } from '../types'

export type CartContextValue = {
  items: CartItem[]
  count: number
  addItem: (bookId: string, quantity?: number) => void
  removeItem: (bookId: string) => void
  updateQuantity: (bookId: string, quantity: number) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
