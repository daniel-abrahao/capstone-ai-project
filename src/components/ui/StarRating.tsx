export type StarRatingProps = {
  value: number
  onChange?: (rating: number) => void
  size?: 'sm' | 'md'
}

export function StarRating({ value, onChange, size = 'sm' }: StarRatingProps) {
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5'
  const rounded = Math.round(value)

  return (
    <div
      className="inline-flex items-center gap-0.5"
      role={onChange ? 'radiogroup' : 'img'}
      aria-label={onChange ? 'Rating' : `${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (onChange ? value : rounded)
        const svg = (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`${iconSize} ${filled ? 'text-star fill-star' : 'text-muted-2 fill-none'}`}
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        )

        if (!onChange) {
          return <span key={star}>{svg}</span>
        }

        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
            onClick={() => onChange(star)}
            className="p-0.5 bg-transparent border-0 hover:scale-110 transition-transform"
          >
            {svg}
          </button>
        )
      })}
    </div>
  )
}
