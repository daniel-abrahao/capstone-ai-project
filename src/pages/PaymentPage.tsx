import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { ModalLayout } from '../components/layout/ModalLayout'
import { CardForm } from '../components/payment/CardForm'
import { PaymentMethodTabs } from '../components/payment/PaymentMethodTabs'
import { UpiForm } from '../components/payment/UpiForm'
import { WalletForm } from '../components/payment/WalletForm'
import { Button } from '../components/ui/Button'
import { books } from '../data/books'
import { useCart, useCheckout, useOrders } from '../hooks'
import { delay } from '../services/delay'
import { createOrder } from '../services/orderService'
import type { OrderItem, PaymentMethod } from '../types'
import { formatCurrency } from '../utils/formatCurrency'
import {
  validateCard,
  validateUpi,
  validateWallet,
} from '../utils/validators'
import type { CardDetails, FormErrors } from '../utils/validators'

const initialCard: CardDetails = {
  cardNumber: '',
  nameOnCard: '',
  cvv: '',
  expiry: '',
}

export default function PaymentPage() {
  const navigate = useNavigate()
  const { items, clearCart } = useCart()
  const { orders, addOrder } = useOrders()
  const { address, totals, clearCheckout } = useCheckout()

  const [method, setMethod] = useState<PaymentMethod>('credit-card')
  const [card, setCard] = useState<CardDetails>(initialCard)
  const [cardErrors, setCardErrors] = useState<FormErrors<CardDetails>>({})
  const [upiId, setUpiId] = useState('')
  const [upiError, setUpiError] = useState<string | undefined>()
  const [wallet, setWallet] = useState('')
  const [walletError, setWalletError] = useState<string | undefined>()

  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentError, setPaymentError] = useState<string | undefined>()
  const [completed, setCompleted] = useState(false)

  if (!completed && (items.length === 0 || !address || !totals)) {
    return <Navigate to="/cart" replace />
  }

  if (!address || !totals) {
    return null
  }

  const handleMethodChange = (next: PaymentMethod) => {
    setMethod(next)
    setCardErrors({})
    setUpiError(undefined)
    setWalletError(undefined)
    setPaymentError(undefined)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setPaymentError(undefined)

    if (method === 'credit-card' || method === 'debit-card') {
      const errors = validateCard(card)
      if (Object.keys(errors).length > 0) {
        setCardErrors(errors)
        return
      }
    } else if (method === 'upi') {
      const err = validateUpi(upiId)
      if (err) {
        setUpiError(err)
        return
      }
    } else {
      const err = validateWallet(wallet)
      if (err) {
        setWalletError(err)
        return
      }
    }

    setIsProcessing(true)

    const isMockFailure =
      (method === 'credit-card' || method === 'debit-card') &&
      card.cardNumber.replace(/\D/g, '') === '0000000000000000'

    if (isMockFailure) {
      await delay(undefined, 500)
      setIsProcessing(false)
      setPaymentError('Payment declined. Please check your card details or try another method.')
      return
    }

    const orderItems: OrderItem[] = items
      .map((item) => {
        const book = books.find((b) => b.id === item.bookId)
        return book ? { bookId: book.id, quantity: item.quantity, unitPrice: book.price } : null
      })
      .filter((entry): entry is OrderItem => entry !== null)

    const created = await createOrder(
      {
        items: orderItems,
        address,
        paymentMethod: method,
        subtotal: totals.subtotal,
        tax: totals.tax,
        discount: totals.discount,
        giftPointsUsed: totals.giftPointsUsed,
        total: totals.total,
      },
      orders,
    )

    setCompleted(true)
    addOrder(created)
    clearCart()
    clearCheckout()
    navigate(`/order-success/${created.id}`, { replace: true })
  }

  return (
    <ModalLayout maxWidthClass="max-w-[580px]">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-border">
          <h1 className="text-xl font-light text-text m-0">Complete Payment</h1>
          <p className="text-sm text-text m-0">
            Payable Amount: <strong className="font-bold">{formatCurrency(totals.total)}</strong>
          </p>
        </div>

        {paymentError && (
          <div role="alert" className="bg-danger/15 border border-danger text-text text-xs p-3">
            {paymentError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-4">
            <PaymentMethodTabs active={method} onChange={handleMethodChange} />
          </div>

          <div className="sm:col-span-8 space-y-5">
            {(method === 'credit-card' || method === 'debit-card') && (
              <CardForm
                value={card}
                errors={cardErrors}
                onChange={(patch) => {
                  setCard((prev) => ({ ...prev, ...patch }))
                  setCardErrors((prev) => {
                    const next = { ...prev }
                    for (const k of Object.keys(patch) as (keyof CardDetails)[]) {
                      delete next[k]
                    }
                    return next
                  })
                }}
              />
            )}

            {method === 'upi' && (
              <UpiForm
                value={upiId}
                error={upiError}
                onChange={(val) => {
                  setUpiId(val)
                  setUpiError(undefined)
                }}
              />
            )}

            {method === 'wallet' && (
              <WalletForm
                value={wallet}
                error={walletError}
                onChange={(val) => {
                  setWallet(val)
                  setWalletError(undefined)
                }}
              />
            )}

            <Button
              type="submit"
              variant="primary"
              disabled={isProcessing}
              className="w-full"
              icon={
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              }
            >
              {isProcessing ? 'Processing...' : 'Pay Now'}
            </Button>
          </div>
        </div>
      </form>
    </ModalLayout>
  )
}
