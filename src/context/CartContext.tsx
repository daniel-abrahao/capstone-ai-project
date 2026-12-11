import { useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import type { CartItem } from '../types'
import { CartContext } from './contexts'
import type { CartContextValue } from './contexts'

const STORAGE_KEY = 'book-worm:cart'

type CartAction =
  | { type: 'ADD'; bookId: string; quantity: number }
  | { type: 'REMOVE'; bookId: string }
  | { type: 'UPDATE_QUANTITY'; bookId: string; quantity: number }
  | { type: 'CLEAR' }

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as CartItem).bookId === 'string' &&
        typeof (item as CartItem).quantity === 'number' &&
        (item as CartItem).quantity > 0,
    )
  } catch {
    return []
  }
}

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD': {
      if (action.quantity <= 0) return state
      const existing = state.find((item) => item.bookId === action.bookId)
      if (existing) {
        return state.map((item) =>
          item.bookId === action.bookId
            ? { ...item, quantity: item.quantity + action.quantity }
            : item,
        )
      }
      return [...state, { bookId: action.bookId, quantity: action.quantity }]
    }
    case 'REMOVE':
      return state.filter((item) => item.bookId !== action.bookId)
    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return state.filter((item) => item.bookId !== action.bookId)
      }
      return state.map((item) =>
        item.bookId === action.bookId ? { ...item, quantity: action.quantity } : item,
      )
    }
    case 'CLEAR':
      return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage quota errors
    }
  }, [items])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    return {
      items,
      count,
      addItem: (bookId, quantity = 1) => dispatch({ type: 'ADD', bookId, quantity }),
      removeItem: (bookId) => dispatch({ type: 'REMOVE', bookId }),
      updateQuantity: (bookId, quantity) =>
        dispatch({ type: 'UPDATE_QUANTITY', bookId, quantity }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
