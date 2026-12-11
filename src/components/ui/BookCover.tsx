import type { BookCoverStyle } from '../../types'

export type BookCoverProps = {
  title: string
  authorName: string
  cover: BookCoverStyle
  description?: string
  size?: 'sm' | 'md' | 'lg'
  side?: 'front' | 'back'
  className?: string
}

const sizeClasses = {
  sm: 'w-20 h-28 p-2',
  md: 'w-[140px] h-[210px] p-3',
  lg: 'w-[170px] h-[255px] p-4',
}

export function BookCover({
  title,
  authorName,
  cover,
  description,
  size = 'md',
  side = 'front',
  className = '',
}: BookCoverProps) {
  return (
    <div
      style={{ backgroundColor: cover.bg, color: cover.fg }}
      className={`shrink-0 flex flex-col justify-between select-none border border-white/10 overflow-hidden ${sizeClasses[size]} ${className}`}
    >
      {side === 'front' ? (
        <>
          <div className="space-y-1">
            {cover.subtitle && (
              <p className="text-[10px] uppercase tracking-wider opacity-80 leading-tight line-clamp-1">
                {cover.subtitle}
              </p>
            )}
            <p
              className={`font-semibold leading-snug ${
                size === 'sm' ? 'text-[11px] line-clamp-3' : 'text-sm line-clamp-4'
              }`}
            >
              {title}
            </p>
          </div>
          <div className="pt-2 border-t border-current/20">
            <p className={`opacity-90 truncate ${size === 'sm' ? 'text-[10px]' : 'text-xs'}`}>
              {authorName}
            </p>
          </div>
        </>
      ) : (
        <>
          <p className="text-[10px] uppercase tracking-wider opacity-75">About this book</p>
          <p className="text-[11px] leading-relaxed opacity-90 line-clamp-6">
            {description ?? title}
          </p>
          <p className="text-[10px] opacity-75 truncate">{authorName}</p>
        </>
      )}
    </div>
  )
}
