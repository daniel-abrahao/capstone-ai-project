import type { Address } from '../types'

export type FormErrors<T> = Partial<Record<keyof T, string>>

export type CardDetails = {
  cardNumber: string
  nameOnCard: string
  cvv: string
  expiry: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const UPI_PATTERN = /^[\w.-]{2,}@[a-zA-Z]{2,}$/

export function validateAddress(address: Address): FormErrors<Address> {
  const errors: FormErrors<Address> = {}
  const required: [keyof Address, string][] = [
    ['firstName', 'First name'],
    ['lastName', 'Last name'],
    ['line', 'Address'],
    ['city', 'City'],
    ['state', 'State'],
    ['country', 'Country'],
  ]
  for (const [key, label] of required) {
    if (!address[key].trim()) errors[key] = `${label} is required`
  }

  if (!address.email.trim()) errors.email = 'E-mail is required'
  else if (!EMAIL_PATTERN.test(address.email.trim())) errors.email = 'Enter a valid e-mail'

  if (!address.pin.trim()) errors.pin = 'Pin is required'
  else if (!/^\d{6}$/.test(address.pin.trim())) errors.pin = 'Pin must have 6 digits'

  if (!address.phone.trim()) errors.phone = 'Phone number is required'
  else if (!/^\d{10}$/.test(address.phone.trim())) errors.phone = 'Phone number must have 10 digits'

  return errors
}

export function validateExpiry(expiry: string, now: Date = new Date()): string | undefined {
  const match = /^(\d{2})\/(\d{4})$/.exec(expiry.trim())
  if (!match) return 'Use format MM/YYYY'
  const month = Number(match[1])
  const year = Number(match[2])
  if (month < 1 || month > 12) return 'Invalid month'
  const currentIndex = now.getFullYear() * 12 + now.getMonth()
  if (year * 12 + (month - 1) < currentIndex) return 'Card has expired'
  return undefined
}

export function validateCard(card: CardDetails, now: Date = new Date()): FormErrors<CardDetails> {
  const errors: FormErrors<CardDetails> = {}
  if (!/^\d{16}$/.test(card.cardNumber.replace(/[\s-]/g, ''))) errors.cardNumber = 'Card number must have 16 digits'
  if (!card.nameOnCard.trim()) errors.nameOnCard = 'Name on card is required'
  if (!/^\d{3}$/.test(card.cvv.trim())) errors.cvv = 'CVV must have 3 digits'
  const expiryError = validateExpiry(card.expiry, now)
  if (expiryError) errors.expiry = expiryError
  return errors
}

export function validateUpi(upiId: string): string | undefined {
  if (!upiId.trim()) return 'UPI id is required'
  if (!UPI_PATTERN.test(upiId.trim())) return 'Enter a valid UPI id (name@bank)'
  return undefined
}

export function validateWallet(wallet: string): string | undefined {
  return wallet.trim() ? undefined : 'Select a wallet'
}
