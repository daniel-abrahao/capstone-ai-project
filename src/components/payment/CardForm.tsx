import type { CardDetails, FormErrors } from '../../utils/validators'
import { Field } from '../ui/Field'

export type CardFormProps = {
  value: CardDetails
  errors: FormErrors<CardDetails>
  onChange: (patch: Partial<CardDetails>) => void
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1-')
}

export function CardForm({ value, errors, onChange }: CardFormProps) {
  return (
    <div className="space-y-4">
      <Field
        label="Card Number"
        value={value.cardNumber}
        error={errors.cardNumber}
        placeholder="XXXX-XXXX-XXXX-XXXX"
        inputMode="numeric"
        maxLength={19}
        onChange={(e) => onChange({ cardNumber: formatCardNumber(e.target.value) })}
      />

      <Field
        label="Name on Card"
        value={value.nameOnCard}
        error={errors.nameOnCard}
        placeholder="Name on Card"
        onChange={(e) => onChange({ nameOnCard: e.target.value })}
      />

      <div className="grid grid-cols-2 gap-3">
        <Field
          label="CVV"
          value={value.cvv}
          error={errors.cvv}
          placeholder="XXX"
          inputMode="numeric"
          maxLength={3}
          onChange={(e) => onChange({ cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
        />

        <Field
          label="Date of Expiry"
          value={value.expiry}
          error={errors.expiry}
          placeholder="MM/YYYY"
          maxLength={7}
          onChange={(e) => onChange({ expiry: e.target.value })}
        />
      </div>
    </div>
  )
}
