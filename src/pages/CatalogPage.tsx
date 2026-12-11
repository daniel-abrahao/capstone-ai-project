import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { BookSection } from '../components/catalog/BookSection'
import { CategorySidebar } from '../components/catalog/CategorySidebar'
import { FilterBar } from '../components/catalog/FilterBar'
import type { FilterBarValues } from '../components/catalog/FilterBar'
import { Layout } from '../components/layout/Layout'
import { Button } from '../components/ui/Button'
import { ALL_CATEGORIES } from '../data/categories'
import {
  filterBooks,
  findAuthor,
  getBooksBySection,
  isBrowsingAll,
  sortBooks,
} from '../services/catalogService'
import type { BookFilters, PriceRange, SortOption } from '../services/catalogService'
import type { BookFormat } from '../types'

const recommendedBooks = getBooksBySection('recommended')
const bestsellerBooks = getBooksBySection('bestseller')
const newBooks = getBooksBySection('new')

type ActiveChip = {
  key: string
  label: string
}

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') ?? ALL_CATEGORIES
  const search = searchParams.get('q') ?? ''
  const language = searchParams.get('language') ?? 'All'
  const format = (searchParams.get('format') as BookFormat | 'All' | null) ?? 'All'
  const price = (searchParams.get('price') as PriceRange | null) ?? 'all'
  const sort = (searchParams.get('sort') as SortOption | null) ?? 'relevance'
  const publisher = searchParams.get('publisher') ?? ''
  const author = searchParams.get('author') ?? ''

  const filters: BookFilters = useMemo(
    () => ({
      category,
      search,
      language,
      format,
      price,
      publisher: publisher || undefined,
      author: author || undefined,
    }),
    [category, search, language, format, price, publisher, author],
  )

  const browsingAll = isBrowsingAll(filters) && sort === 'relevance'

  const filteredResults = useMemo(() => {
    if (browsingAll) return []
    return sortBooks(filterBooks(filters), sort)
  }, [browsingAll, filters, sort])

  const updateParams = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams)
    for (const [key, val] of Object.entries(updates)) {
      if (!val || val === 'All' || val === 'all' || (key === 'sort' && val === 'relevance')) {
        next.delete(key)
      } else {
        next.set(key, val)
      }
    }
    setSearchParams(next)
  }

  const handleFilterChange = (patch: Partial<FilterBarValues>) => {
    const updates: Record<string, string | undefined> = {}
    if ('search' in patch) updates.q = patch.search
    if ('language' in patch) updates.language = patch.language
    if ('format' in patch) updates.format = patch.format
    if ('price' in patch) updates.price = patch.price
    if ('sort' in patch) updates.sort = patch.sort
    updateParams(updates)
  }

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams())
  }

  const activeChips: ActiveChip[] = []
  if (category && category !== ALL_CATEGORIES) {
    activeChips.push({ key: 'category', label: `Category: ${category}` })
  }
  if (publisher) {
    activeChips.push({ key: 'publisher', label: `Publisher: ${publisher}` })
  }
  if (author) {
    const authorName = findAuthor(author)?.name ?? author
    activeChips.push({ key: 'author', label: `Author: ${authorName}` })
  }
  if (search.trim()) {
    activeChips.push({ key: 'q', label: `Search: "${search.trim()}"` })
  }
  if (language !== 'All') {
    activeChips.push({ key: 'language', label: `Language: ${language}` })
  }
  if (format !== 'All') {
    activeChips.push({ key: 'format', label: `Format: ${format}` })
  }
  if (price !== 'all') {
    activeChips.push({ key: 'price', label: `Price: ${price}` })
  }

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-48px)]">
        <CategorySidebar
          activeCategory={category}
          onSelectCategory={(nextCat) => updateParams({ category: nextCat })}
        />

        <div className="flex-1 min-w-0 px-4 sm:px-6 py-5 space-y-6">
          <h1 className="sr-only">Catalogue</h1>

          <FilterBar
            values={{ search, language, format, price, sort }}
            onChange={handleFilterChange}
          />

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
              {activeChips.map((chip) => (
                <span
                  key={chip.key}
                  className="inline-flex items-center gap-2 bg-surface border border-border px-2.5 py-1 text-xs text-text"
                >
                  <span>{chip.label}</span>
                  <button
                    type="button"
                    aria-label={`Clear ${chip.label}`}
                    onClick={() => updateParams({ [chip.key]: undefined })}
                    className="bg-transparent border-0 text-muted hover:text-text p-0 leading-none"
                  >
                    ×
                  </button>
                </span>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs text-link bg-transparent border-0 underline hover:text-[#a6c8ff] px-1"
              >
                Clear all
              </button>
            </div>
          )}

          {browsingAll ? (
            <div className="space-y-8">
              <BookSection title="Recommended for You" books={recommendedBooks} />
              <BookSection title="Bestsellers this Month" books={bestsellerBooks} />
              <BookSection title="New Launches" books={newBooks} />
            </div>
          ) : filteredResults.length > 0 ? (
            <BookSection
              title={`Results (${filteredResults.length})`}
              books={filteredResults}
            />
          ) : (
            <div className="bg-surface border border-border p-10 text-center space-y-4">
              <p className="text-base text-text m-0">No books match your current filters.</p>
              <p className="text-sm text-muted m-0">
                Try adjusting your search or clearing the active filters.
              </p>
              <Button variant="primary" onClick={clearAllFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
