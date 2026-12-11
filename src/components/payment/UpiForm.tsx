import { Field } from '../ui/Field'

export type UpiFormProps = {
  value: string
  error?: string
  onChange: (upiId: string) => void
}

export function UpiForm({ value, error, onChange }: UpiFormProps) {
  return (
    <div className="space-y-4">
      <Field
        label="UPI ID"
        value={value}
        error={error}
        placeholder="yourname@bank"
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="text-xs text-muted m-0">
        Enter your registered UPI ID to approve the payment request.
      </p>
    </div>
  )
}
