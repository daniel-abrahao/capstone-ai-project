import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { AddressForm } from '../components/cart/AddressForm'
import { CartItemCard } from '../components/cart/CartItemCard'
import { GrandTotal } from '../components/cart/GrandTotal'
import { RecommendedBooks } from '../components/cart/RecommendedBooks'
import { Breadcrumb } from '../components/layout/Breadcrumb'
import { Layout } from '../components/layout/Layout'
import { books } from '../data/books'
import { coupons } from '../data/coupons'
import { savedAddress } from '../data/savedAddress'
import { useCart, useCheckout, useOrders } from '../hooks'
import type { Address } from '../types'
import { calculateTotals } from '../utils/calculateTotals'
import { validateAddress } from '../utils/validators'
import type { FormErrors } from '../utils/validators'

const emptyAddress: Address = {
  firstName: '',
  lastName: '',
  line: '',
  email: '',
  city: '',
  pin: '',
  phoneCode: '+91',
  phone: '',
  state: '',
  country: 'India',
}

export default function CartPage() {
  const navigate = useNavigate()
  const { items, count, updateQuantity, removeItem } = useCart()
  const { giftPointsBalance } = useOrders()
  const { setCheckoutData } = useCheckout()

  const [useSaved, setUseSaved] = useState(false)
  const [address, setAddress] = useState<Address>(emptyAddress)
  const [errors, setErrors] = useState<FormErrors<Address>>({})

  const [couponCode, setCouponCode] = useState('')
  const [couponDiscount, setCouponDiscount] = useState(0)
  const [couponError, setCouponError] = useState<string | undefined>()
  const [giftPointsInput, setGiftPointsInput] = useState(0)

  const resolvedItems = useMemo(
    () =>
      items
        .map((item) => {
          const book = books.find((b) => b.id === item.bookId)
          return book ? { book, quantity: item.quantity } : null
        })
        .filter((entry): entry is { book: (typeof books)[number]; quantity: number } => entry !== null),
    [items],
  )

  const subtotal = useMemo(
    () => resolvedItems.reduce((sum, entry) => sum + entry.book.price * entry.quantity, 0),
    [resolvedItems],
  )

  const totals = useMemo(
    () =>
      calculateTotals({
        subtotal,
        couponDiscount,
        giftPoints: giftPointsInput,
        giftPointsBalance,
      }),
    [subtotal, couponDiscount, giftPointsInput, giftPointsBalance],
  )

  const handleToggleSavedAddress = (checked: boolean) => {
    setUseSaved(checked)
    setAddress(checked ? { ...savedAddress } : { ...emptyAddress })
    setErrors({})
  }

  const handleAddressChange = (patch: Partial<Address>) => {
    setAddress((prev) => ({ ...prev, ...patch }))
    setErrors((prev) => {
      const next = { ...prev }
      for (const key of Object.keys(patch) as (keyof Address)[]) {
        delete next[key]
      }
      return next
    })
  }

  const handleApplyCoupon = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase()
    if (!code) {
      setCouponCode('')
      setCouponDiscount(0)
      setCouponError(undefined)
      return
    }
    const found = coupons.find((c) => c.code.toUpperCase() === code)
    if (!found) {
      setCouponCode('')
      setCouponDiscount(0)
      setCouponError('Invalid coupon code')
      return
    }
    setCouponCode(found.code)
    setCouponDiscount(found.discount)
    setCouponError(undefined)
  }

  const handlePayNow = () => {
    const validationErrors = validateAddress(address)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setCheckoutData({
      address,
      couponCode,
      couponDiscount,
      giftPointsToRedeem: totals.giftPointsUsed,
      totals,
    })
    navigate('/payment')
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-8">
        <div>
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Shopping Cart' },
              { label: 'Checkout' },
            ]}
          />
          <h1 className="text-2xl font-light text-text m-0">Shopping Cart</h1>
        </div>

        {resolvedItems.length === 0 ? (
          <div className="bg-surface border border-border p-10 text-center space-y-4">
            <p className="text-base text-text m-0">Your shopping cart is empty.</p>
            <p className="text-sm text-muted m-0">
              Add some books from our catalogue to get started.
            </p>
            <Link
              to="/"
              className="inline-block bg-primary hover:bg-primary-hover text-white no-underline px-4 py-2.5 text-sm transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {resolvedItems.map(({ book, quantity }) => (
                <CartItemCard
                  key={book.id}
                  book={book}
                  quantity={quantity}
                  onQuantityChange={(qty) => updateQuantity(book.id, qty)}
                  onRemove={() => removeItem(book.id)}
                />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <AddressForm
                  address={address}
                  errors={errors}
                  useSavedAddress={useSaved}
                  onToggleSavedAddress={handleToggleSavedAddress}
                  onChange={handleAddressChange}
                />
              </div>

              <div className="lg:col-span-5">
                <GrandTotal
                  itemCount={count}
                  totals={totals}
                  couponCode={couponCode}
                  couponError={couponError}
                  giftPointsBalance={giftPointsBalance}
                  giftPointsInput={giftPointsInput}
                  onApplyCoupon={handleApplyCoupon}
                  onGiftPointsChange={setGiftPointsInput}
                  onPayNow={handlePayNow}
                />
              </div>
            </div>
          </div>
        )}

        <RecommendedBooks excludeBookIds={items.map((i) => i.bookId)} />
      </div>
    </Layout>
  )
}
