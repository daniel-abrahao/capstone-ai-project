import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../ui/Button'
import { StarRating } from '../ui/StarRating'

const MAX_LENGTH = 100

export type ReviewFormProps = {
  onSubmit: (review: { text: string; rating: number }) => void
}

export function ReviewForm({ onSubmit }: ReviewFormProps) {
  const [text, setText] = useState('')
  const [rating, setRating] = useState(0)

  const trimmed = text.trim()
  const isValid = trimmed.length > 0 && trimmed.length <= MAX_LENGTH && rating >= 1

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!isValid) return
    onSubmit({ text: trimmed, rating })
    setText('')
    setRating(0)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-border p-4 space-y-3">
      <div className="flex items-center justify-between">
        <label htmlFor="review-textarea" className="text-sm text-text">
          Leave Your Review
        </label>
        <span className="text-xs text-muted-2">
          {text.length}/{MAX_LENGTH}
        </span>
      </div>

      <textarea
        id="review-textarea"
        value={text}
        maxLength={MAX_LENGTH}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Share your thoughts about this book..."
        className="w-full p-3 bg-field text-text text-sm rounded-none border-0 border-b border-[#8d8d8d] focus:border-primary placeholder:text-muted-2 focus:outline-none resize-y"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted">Your rating:</span>
          <StarRating value={rating} onChange={setRating} size="md" />
        </div>

        <Button type="submit" variant="primary" disabled={!isValid}>
          Submit
        </Button>
      </div>
    </form>
  )
}
