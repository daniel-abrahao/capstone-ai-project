import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { CheckoutContext } from './contexts'
import type { CheckoutContextValue, CheckoutData } from './contexts'

const initialState: Omit<CheckoutContextValue, 'setCheckoutData' | 'clearCheckout'> = {
  address: null,
  couponCode: '',
  couponDiscount: 0,
  giftPointsToRedeem: 0,
  totals: null,
}

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initialState)

  const setCheckoutData = useCallback((data: CheckoutData) => {
    setState(data)
  }, [])

  const clearCheckout = useCallback(() => {
    setState(initialState)
  }, [])

  const value = useMemo<CheckoutContextValue>(
    () => ({
      ...state,
      setCheckoutData,
      clearCheckout,
    }),
    [state, setCheckoutData, clearCheckout],
  )

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
}
