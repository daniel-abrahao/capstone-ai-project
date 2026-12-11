import { Select } from '../ui/Field'

export type WalletFormProps = {
  value: string
  error?: string
  onChange: (wallet: string) => void
}

const wallets = ['Paytm', 'PhonePe', 'Amazon Pay', 'Google Pay']

export function WalletForm({ value, error, onChange }: WalletFormProps) {
  return (
    <div className="space-y-4">
      <Select
        label="Select Wallet"
        value={value}
        error={error}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Choose a wallet</option>
        {wallets.map((w) => (
          <option key={w} value={w}>
            {w}
          </option>
        ))}
      </Select>
    </div>
  )
}
