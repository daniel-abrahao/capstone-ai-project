export type Coupon = {
  code: string
  discount: number
}

export const coupons: Coupon[] = [{ code: 'BOOK100', discount: 100 }]

export const TAX_RATE = 0.12

export const GIFT_POINT_VALUE = 1
