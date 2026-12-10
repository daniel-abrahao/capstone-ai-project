import { describe, expect, it } from 'vitest'
import { calculateTotals } from './calculateTotals'
import { deliveryDate } from './deliveryDate'
import { formatCurrency } from './formatCurrency'

describe('formatCurrency', () => {
  it('formats integers without decimals', () => {
    expect(formatCurrency(399)).toBe('₹399')
    expect(formatCurrency(0)).toBe('₹0')
  })

  it('keeps decimals only when needed and uses Indian grouping', () => {
    expect(formatCurrency(508.5)).toBe('₹508.50')
    expect(formatCurrency(123456)).toBe('₹1,23,456')
  })
})

describe('deliveryDate', () => {
  it('adds 5 days and formats as "Ddd, DD Mon"', () => {
    expect(deliveryDate(new Date(2025, 6, 16))).toBe('Mon, 21 Jul')
  })

  it('crosses month boundaries', () => {
    expect(deliveryDate(new Date(2025, 0, 29))).toBe('Mon, 03 Feb')
  })
})

describe('calculateTotals', () => {
  it('computes subtotal + tax (12%, rounded)', () => {
    const t = calculateTotals({ subtotal: 508 })
    expect(t.tax).toBe(61)
    expect(t.total).toBe(569)
    expect(t.deliveryCharges).toBe(0)
  })

  it('applies a coupon', () => {
    const t = calculateTotals({ subtotal: 508, couponDiscount: 100 })
    expect(t.discount).toBe(100)
    expect(t.total).toBe(469)
  })

  it('applies gift points capped by the balance', () => {
    const t = calculateTotals({ subtotal: 508, giftPoints: 500, giftPointsBalance: 200 })
    expect(t.giftPointsUsed).toBe(200)
    expect(t.total).toBe(369)
  })

  it('caps gift points by the remaining payable amount and never goes below 0', () => {
    const t = calculateTotals({ subtotal: 100, couponDiscount: 50, giftPoints: 1000 })
    expect(t.tax).toBe(12)
    expect(t.giftPointsUsed).toBe(62)
    expect(t.total).toBe(0)
  })

  it('caps the coupon at the gross amount and ignores negative input', () => {
    expect(calculateTotals({ subtotal: 10, couponDiscount: 1000 }).total).toBe(0)
    const t = calculateTotals({ subtotal: 100, couponDiscount: -5, giftPoints: -3 })
    expect(t.discount).toBe(0)
    expect(t.total).toBe(112)
  })

  it('adds delivery charges', () => {
    expect(calculateTotals({ subtotal: 100, deliveryCharges: 40 }).total).toBe(152)
  })
})
