import { act, renderHook } from '@testing-library/react'
import { useContext } from 'react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it } from 'vitest'
import { savedAddress } from '../data/savedAddress'
import { calculateTotals } from '../utils/calculateTotals'
import { CheckoutProvider } from './CheckoutContext'
import { CheckoutContext, WishlistContext } from './contexts'
import { WishlistProvider } from './WishlistContext'

function wishlistWrapper({ children }: { children: ReactNode }) {
  return <WishlistProvider>{children}</WishlistProvider>
}

function checkoutWrapper({ children }: { children: ReactNode }) {
  return <CheckoutProvider>{children}</CheckoutProvider>
}

describe('WishlistContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('toggles book ids and persists to localStorage', () => {
    const { result, unmount } = renderHook(
      () => {
        const ctx = useContext(WishlistContext)
        if (!ctx) throw new Error('WishlistContext missing')
        return ctx
      },
      { wrapper: wishlistWrapper },
    )

    expect(result.current.isWishlisted('joy-of-minimalism')).toBe(false)

    act(() => {
      result.current.toggleWishlist('joy-of-minimalism')
    })
    expect(result.current.isWishlisted('joy-of-minimalism')).toBe(true)

    unmount()

    const { result: restored } = renderHook(
      () => {
        const ctx = useContext(WishlistContext)
        if (!ctx) throw new Error('WishlistContext missing')
        return ctx
      },
      { wrapper: wishlistWrapper },
    )
    expect(restored.current.isWishlisted('joy-of-minimalism')).toBe(true)

    act(() => {
      restored.current.toggleWishlist('joy-of-minimalism')
    })
    expect(restored.current.isWishlisted('joy-of-minimalism')).toBe(false)
  })
})

describe('CheckoutContext', () => {
  it('stores and clears checkout data', () => {
    const { result } = renderHook(
      () => {
        const ctx = useContext(CheckoutContext)
        if (!ctx) throw new Error('CheckoutContext missing')
        return ctx
      },
      { wrapper: checkoutWrapper },
    )

    expect(result.current.address).toBeNull()
    expect(result.current.totals).toBeNull()

    const totals = calculateTotals({ subtotal: 508, couponDiscount: 100, giftPoints: 20 })

    act(() => {
      result.current.setCheckoutData({
        address: savedAddress,
        couponCode: 'BOOK100',
        couponDiscount: 100,
        giftPointsToRedeem: 20,
        totals,
      })
    })

    expect(result.current.address).toEqual(savedAddress)
    expect(result.current.couponCode).toBe('BOOK100')
    expect(result.current.totals).toEqual(totals)

    act(() => {
      result.current.clearCheckout()
    })

    expect(result.current.address).toBeNull()
    expect(result.current.couponCode).toBe('')
    expect(result.current.totals).toBeNull()
  })
})
