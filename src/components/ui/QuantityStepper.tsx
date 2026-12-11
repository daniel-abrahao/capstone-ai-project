export type QuantityStepperProps = {
  value: number
  min?: number
  max?: number
  onChange: (next: number) => void
  itemLabel?: string
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  itemLabel = 'quantity',
}: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center bg-field border-b border-[#8d8d8d] h-8">
      <span
        aria-live="polite"
        className="px-3 text-sm text-text min-w-8 text-center select-none"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={`Decrease ${itemLabel}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-8 h-full flex items-center justify-center border-l border-border text-text hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed"
      >
        −
      </button>
      <button
        type="button"
        aria-label={`Increase ${itemLabel}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="w-8 h-full flex items-center justify-center border-l border-border text-text hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed"
      >
        +
      </button>
    </div>
  )
}
