import type { Address } from '../../types'
import type { FormErrors } from '../../utils/validators'
import { Field, Select } from '../ui/Field'

export type AddressFormProps = {
  address: Address
  errors: FormErrors<Address>
  useSavedAddress: boolean
  onToggleSavedAddress: (checked: boolean) => void
  onChange: (patch: Partial<Address>) => void
}

export function AddressForm({
  address,
  errors,
  useSavedAddress,
  onToggleSavedAddress,
  onChange,
}: AddressFormProps) {
  return (
    <section aria-labelledby="address-heading" className="bg-surface border border-border p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="address-heading" className="text-lg font-normal text-text m-0">
          Delivery Address
        </h2>

        <label className="inline-flex items-center gap-2 text-xs text-text cursor-pointer select-none">
          <input
            type="checkbox"
            checked={useSavedAddress}
            onChange={(e) => onToggleSavedAddress(e.target.checked)}
            className="w-4 h-4 accent-primary"
          />
          <span>Use Saved Address</span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field
          label="First Name"
          value={address.firstName}
          error={errors.firstName}
          onChange={(e) => onChange({ firstName: e.target.value })}
          placeholder="First Name"
        />
        <Field
          label="Last Name"
          value={address.lastName}
          error={errors.lastName}
          onChange={(e) => onChange({ lastName: e.target.value })}
          placeholder="Last Name"
        />

        <Field
          label="Address"
          value={address.line}
          error={errors.line}
          onChange={(e) => onChange({ line: e.target.value })}
          placeholder="Address Line 2"
          containerClassName="sm:col-span-2"
        />

        <Field
          label="e-mail"
          type="email"
          value={address.email}
          error={errors.email}
          onChange={(e) => onChange({ email: e.target.value })}
          placeholder="you@example.com"
        />
        <Field
          label="City"
          value={address.city}
          error={errors.city}
          onChange={(e) => onChange({ city: e.target.value })}
          placeholder="City"
        />

        <Field
          label="Pin"
          value={address.pin}
          error={errors.pin}
          onChange={(e) => onChange({ pin: e.target.value })}
          placeholder="6-digit PIN"
          maxLength={6}
        />

        <div className="flex flex-col gap-1">
          <label htmlFor="cart-phone-number" className="text-xs text-muted">
            Phone Number
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              value={address.phoneCode}
              onChange={(e) => onChange({ phoneCode: e.target.value })}
              className="w-20 h-10 px-2 bg-field text-text text-sm rounded-none border-0 border-b border-[#8d8d8d] focus:border-primary focus:outline-none"
            >
              <option value="+91">+91</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
            </select>
            <input
              id="cart-phone-number"
              type="tel"
              value={address.phone}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? 'cart-phone-error' : undefined}
              onChange={(e) => onChange({ phone: e.target.value })}
              placeholder="10-digit number"
              maxLength={10}
              className={`flex-1 min-w-0 h-10 px-3 bg-field text-text text-sm rounded-none border-0 border-b ${
                errors.phone ? 'border-danger' : 'border-[#8d8d8d] focus:border-primary'
              } placeholder:text-muted-2 focus:outline-none`}
            />
          </div>
          {errors.phone && (
            <span id="cart-phone-error" role="alert" className="text-xs text-danger">
              {errors.phone}
            </span>
          )}
        </div>

        <Field
          label="State"
          value={address.state}
          error={errors.state}
          onChange={(e) => onChange({ state: e.target.value })}
          placeholder="State"
        />

        <Select
          label="Country"
          value={address.country}
          error={errors.country}
          onChange={(e) => onChange({ country: e.target.value })}
        >
          <option value="India">India</option>
          <option value="United States">United States</option>
          <option value="United Kingdom">United Kingdom</option>
        </Select>
      </div>
    </section>
  )
}
