import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { WishlistContext } from './contexts'
import type { WishlistContextValue } from './contexts'

const STORAGE_KEY = 'book-worm:wishlist'

function loadWishlist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string')
  } catch {
    return []
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [bookIds, setBookIds] = useState<string[]>(loadWishlist)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookIds))
    } catch {
      // Ignore storage quota errors
    }
  }, [bookIds])

  const value = useMemo<WishlistContextValue>(
    () => ({
      bookIds,
      isWishlisted: (bookId) => bookIds.includes(bookId),
      toggleWishlist: (bookId) =>
        setBookIds((prev) =>
          prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId],
        ),
    }),
    [bookIds],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
