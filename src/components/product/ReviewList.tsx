import type { Review } from '../../types'
import { StarRating } from '../ui/StarRating'

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-sm text-muted">No reviews yet. Be the first to leave one!</p>
  }

  return (
    <ul className="list-none p-0 m-0 space-y-3">
      {reviews.map((review) => (
        <li key={review.id} className="bg-surface border border-border p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-text">{review.author}</span>
            <StarRating value={review.rating} size="sm" />
          </div>
          <p className="text-sm text-muted leading-relaxed m-0">{review.text}</p>
        </li>
      ))}
    </ul>
  )
}
