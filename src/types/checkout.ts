export type Address = {
  firstName: string
  lastName: string
  line: string
  email: string
  city: string
  pin: string
  phoneCode: string
  phone: string
  state: string
  country: string
}

export type PaymentMethod = 'credit-card' | 'debit-card' | 'upi' | 'wallet'
