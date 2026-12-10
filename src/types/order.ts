import type { Address, PaymentMethod } from './checkout'

export type OrderItem = {
  bookId: string
  quantity: number
  unitPrice: number
}

export type Order = {
  id: string
  items: OrderItem[]
  address: Address
  paymentMethod: PaymentMethod
  subtotal: number
  tax: number
  discount: number
  giftPointsUsed: number
  total: number
  createdAt: string
}
