import type { PaymentMethod } from '../../types'

const tabs: { id: PaymentMethod; label: string }[] = [
  { id: 'credit-card', label: 'Credit Card' },
  { id: 'debit-card', label: 'Debit card' },
  { id: 'upi', label: 'UPI' },
  { id: 'wallet', label: 'Wallet' },
]

export type PaymentMethodTabsProps = {
  active: PaymentMethod
  onChange: (method: PaymentMethod) => void
}

export function PaymentMethodTabs({ active, onChange }: PaymentMethodTabsProps) {
  return (
    <div role="tablist" aria-label="Payment methods" className="flex flex-col border-r border-border">
      {tabs.map((tab) => {
        const isSelected = active === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(tab.id)}
            className={`text-left px-4 py-3 text-sm border-0 border-l-4 transition-colors ${
              isSelected
                ? 'border-primary bg-field text-text font-semibold'
                : 'border-transparent bg-transparent text-muted hover:text-text hover:bg-field/40'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
