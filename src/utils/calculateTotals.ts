import { GIFT_POINT_VALUE, TAX_RATE } from '../data/coupons'

export type TotalsInput = {
  subtotal: number
  couponDiscount?: number
  giftPoints?: number
  giftPointsBalance?: number
  deliveryCharges?: number
}

export type Totals = {
  subtotal: number
  tax: number
  deliveryCharges: number
  couponDiscount: number
  giftPointsUsed: number
  giftPointsDiscount: number
  discount: number
  total: number
}

export function calculateTotals({
  subtotal,
  couponDiscount = 0,
  giftPoints = 0,
  giftPointsBalance = Infinity,
  deliveryCharges = 0,
}: TotalsInput): Totals {
  const tax = Math.round(subtotal * TAX_RATE)
  const gross = subtotal + tax + deliveryCharges

  const appliedCoupon = Math.min(Math.max(couponDiscount, 0), gross)
  const remaining = gross - appliedCoupon

  const maxPoints = Math.min(Math.max(Math.floor(giftPoints), 0), giftPointsBalance, Math.floor(remaining / GIFT_POINT_VALUE))
  const giftPointsDiscount = maxPoints * GIFT_POINT_VALUE

  return {
    subtotal,
    tax,
    deliveryCharges,
    couponDiscount: appliedCoupon,
    giftPointsUsed: maxPoints,
    giftPointsDiscount,
    discount: appliedCoupon + giftPointsDiscount,
    total: Math.max(remaining - giftPointsDiscount, 0),
  }
}
