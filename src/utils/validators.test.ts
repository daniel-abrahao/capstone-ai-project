import { describe, expect, it } from 'vitest'
import { savedAddress } from '../data/savedAddress'
import { validateAddress, validateCard, validateExpiry, validateUpi, validateWallet } from './validators'

const now = new Date(2025, 6, 15)

describe('validateAddress', () => {
  it('accepts the saved address', () => {
    expect(validateAddress(savedAddress)).toEqual({})
  })

  it('reports required fields', () => {
    const errors = validateAddress({
      ...savedAddress,
      firstName: '',
      lastName: ' ',
      line: '',
      city: '',
      state: '',
      country: '',
      email: '',
      pin: '',
      phone: '',
    })
    expect(Object.keys(errors).sort()).toEqual(
      ['city', 'country', 'email', 'firstName', 'lastName', 'line', 'phone', 'pin', 'state'].sort(),
    )
  })

  it('validates e-mail, pin and phone formats', () => {
    const errors = validateAddress({ ...savedAddress, email: 'abc', pin: '12345', phone: '123' })
    expect(errors.email).toBeDefined()
    expect(errors.pin).toBeDefined()
    expect(errors.phone).toBeDefined()
  })
})

describe('validateExpiry', () => {
  it('rejects malformed values and invalid months', () => {
    expect(validateExpiry('2026', now)).toBeDefined()
    expect(validateExpiry('13/2030', now)).toBeDefined()
    expect(validateExpiry('00/2030', now)).toBeDefined()
  })

  it('rejects past dates but accepts the current month and future', () => {
    expect(validateExpiry('06/2025', now)).toBeDefined()
    expect(validateExpiry('07/2025', now)).toBeUndefined()
    expect(validateExpiry('01/2030', now)).toBeUndefined()
  })
})

describe('validateCard', () => {
  const valid = { cardNumber: '1234-5678-9012-3456', nameOnCard: 'Ravi Kumar', cvv: '123', expiry: '12/2030' }

  it('accepts a valid card (dashes/spaces allowed)', () => {
    expect(validateCard(valid, now)).toEqual({})
    expect(validateCard({ ...valid, cardNumber: '1234 5678 9012 3456' }, now)).toEqual({})
  })

  it('reports each invalid field', () => {
    const errors = validateCard({ cardNumber: '123', nameOnCard: '', cvv: '12', expiry: '01/2020' }, now)
    expect(Object.keys(errors).sort()).toEqual(['cardNumber', 'cvv', 'expiry', 'nameOnCard'])
  })
})

describe('validateUpi / validateWallet', () => {
  it('validates UPI ids', () => {
    expect(validateUpi('')).toBeDefined()
    expect(validateUpi('ravi')).toBeDefined()
    expect(validateUpi('ravi@okbank')).toBeUndefined()
  })

  it('requires a wallet selection', () => {
    expect(validateWallet('')).toBeDefined()
    expect(validateWallet('PayWallet')).toBeUndefined()
  })
})
