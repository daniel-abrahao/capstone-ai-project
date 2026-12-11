import type { Author } from '../../types'

export function AuthorBio({ author }: { author?: Author }) {
  if (!author) return null

  const initials = author.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <section aria-labelledby="about-writer-heading" className="space-y-4 pt-6 border-t border-border">
      <h2 id="about-writer-heading" className="text-lg font-normal text-text m-0">
        About the writer
      </h2>

      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <div
          aria-hidden="true"
          className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center text-base font-semibold text-text shrink-0"
        >
          {initials}
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-semibold text-text m-0">{author.name}</h3>
          {author.bio.map((paragraph, idx) => (
            <p key={idx} className="text-sm text-muted leading-relaxed m-0">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
