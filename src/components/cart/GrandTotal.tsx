import { useState } from 'react'
import type { Totals } from '../../utils/calculateTotals'
import { formatCurrency } from '../../utils/formatCurrency'
import { Button } from '../ui/Button'

export type GrandTotalProps = {
  itemCount: number
  totals: Totals
  couponCode: string
  couponError?: string
  giftPointsBalance: number
  giftPointsInput: number
  onApplyCoupon: (code: string) => void
  onGiftPointsChange: (points: number) => void
  onPayNow: () => void
}

export function GrandTotal({
  itemCount,
  totals,
  couponCode,
  couponError,
  giftPointsBalance,
  giftPointsInput,
  onApplyCoupon,
  onGiftPointsChange,
  onPayNow,
}: GrandTotalProps) {
  const [couponDraft, setCouponDraft] = useState(couponCode)

  return (
    <section
      aria-labelledby="grand-total-heading"
      className="bg-surface border border-border p-5 space-y-4 h-fit"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="grand-total-heading" className="text-lg font-normal text-text m-0">
            Grand Total
          </h2>
          <p className="text-xs text-muted m-0">Order summary &amp; discounts</p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 64 48"
          className="w-14 h-10 shrink-0 text-primary opacity-80"
          fill="none"
        >
          <rect x="6" y="10" width="22" height="30" fill="#1d3b6b" />
          <rect x="24" y="6" width="24" height="34" fill="#0f62fe" fillOpacity="0.65" />
          <circle cx="52" cy="14" r="7" fill="#78a9ff" fillOpacity="0.45" />
        </svg>
      </div>

      <dl className="space-y-2 text-sm m-0 border-t border-border pt-3">
        <div className="flex justify-between">
          <dt className="text-muted">
            Price ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </dt>
          <dd className="text-text m-0">{formatCurrency(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Tax</dt>
          <dd className="text-text m-0">{formatCurrency(totals.tax)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery Charges</dt>
          <dd className="text-success m-0 font-semibold">Free</dd>
        </div>
      </dl>

      <div className="space-y-1.5 pt-2 border-t border-border">
        <label htmlFor="coupon-input" className="text-xs text-muted block">
          Apply Coupon <span className="text-muted-2">(try BOOK100)</span>
        </label>
        <div className="flex gap-2">
          <input
            id="coupon-input"
            type="text"
            value={couponDraft}
            onChange={(e) => setCouponDraft(e.target.value)}
            placeholder="Apply Coupon"
            className="flex-1 min-w-0 h-9 px-3 bg-field text-text text-sm rounded-none border-0 border-b border-[#8d8d8d] focus:border-primary placeholder:text-muted-2 focus:outline-none"
          />
          <Button
            variant="secondary"
            onClick={() => onApplyCoupon(couponDraft)}
            className="py-1.5 px-4 text-xs"
          >
            Apply
          </Button>
        </div>
        {couponError && (
          <p role="alert" className="text-xs text-danger m-0">
            {couponError}
          </p>
        )}
        {totals.couponDiscount > 0 && (
          <p className="text-xs text-success m-0">
            Coupon {couponCode} applied ({formatCurrency(totals.couponDiscount)} off)
          </p>
        )}
      </div>

      <div className="space-y-1.5 pt-2 border-t border-border">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="gift-points-input" className="text-muted">
            Redeem Gift Points
          </label>
          <span className="text-muted-2">Balance: {giftPointsBalance} pts</span>
        </div>
        <input
          id="gift-points-input"
          type="number"
          min={0}
          max={giftPointsBalance}
          value={giftPointsInput}
          onChange={(e) => {
            const parsed = Number(e.target.value)
            const clamped = Number.isFinite(parsed)
              ? Math.max(0, Math.min(giftPointsBalance, Math.floor(parsed)))
              : 0
            onGiftPointsChange(clamped)
          }}
          className="w-full h-9 px-3 bg-field text-text text-sm rounded-none border-0 border-b border-[#8d8d8d] focus:border-primary focus:outline-none"
        />
      </div>

      <dl className="space-y-2 text-sm m-0 pt-2 border-t border-border">
        <div className="flex justify-between">
          <dt className="text-muted">Discount</dt>
          <dd className="text-success m-0">{formatCurrency(totals.discount)}</dd>
        </div>
        <div className="flex justify-between text-base font-bold pt-2 border-t border-border">
          <dt className="text-text">Total Amount</dt>
          <dd data-testid="cart-total-amount" className="text-text m-0">
            {formatCurrency(totals.total)}
          </dd>
        </div>
      </dl>

      <Button variant="primary" onClick={onPayNow} className="w-full">
        Pay Now
      </Button>
    </section>
  )
}
