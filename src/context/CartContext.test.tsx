import { act, renderHook } from '@testing-library/react'
import { useContext } from 'react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it } from 'vitest'
import { CartProvider } from './CartContext'
import { CartContext } from './contexts'

function wrapper({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>
}

function useCartTest() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('CartContext missing')
  return ctx
}

describe('CartContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adds, updates, removes, clears items and tracks count', () => {
    const { result } = renderHook(() => useCartTest(), { wrapper })

    expect(result.current.items).toEqual([])
    expect(result.current.count).toBe(0)

    act(() => {
      result.current.addItem('joy-of-minimalism')
      result.current.addItem('joy-of-minimalism', 2)
      result.current.addItem('art-of-focus')
    })

    expect(result.current.items).toEqual([
      { bookId: 'joy-of-minimalism', quantity: 3 },
      { bookId: 'art-of-focus', quantity: 1 },
    ])
    expect(result.current.count).toBe(4)

    act(() => {
      result.current.updateQuantity('joy-of-minimalism', 2)
    })
    expect(result.current.count).toBe(3)

    act(() => {
      result.current.removeItem('art-of-focus')
    })
    expect(result.current.items).toEqual([{ bookId: 'joy-of-minimalism', quantity: 2 }])

    act(() => {
      result.current.clearCart()
    })
    expect(result.current.items).toEqual([])
    expect(result.current.count).toBe(0)
  })

  it('persists cart to localStorage and restores it', () => {
    const { result, unmount } = renderHook(() => useCartTest(), { wrapper })
    act(() => {
      result.current.addItem('midnight-hour', 2)
    })
    unmount()

    const { result: restored } = renderHook(() => useCartTest(), { wrapper })
    expect(restored.current.items).toEqual([{ bookId: 'midnight-hour', quantity: 2 }])
    expect(restored.current.count).toBe(2)
  })
})
