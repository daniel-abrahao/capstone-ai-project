import {
  formatOptions,
  getLanguages,
  priceRangeOptions,
  sortOptions,
} from '../../services/catalogService'
import type { PriceRange, SortOption } from '../../services/catalogService'
import type { BookFormat } from '../../types'
import { Select } from '../ui/Field'

export type FilterBarValues = {
  search: string
  language: string
  format: BookFormat | 'All'
  price: PriceRange
  sort: SortOption
}

export type FilterBarProps = {
  values: FilterBarValues
  onChange: (patch: Partial<FilterBarValues>) => void
}

const languages = getLanguages()

export function FilterBar({ values, onChange }: FilterBarProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
      <div className="flex flex-col gap-1">
        <label htmlFor="catalog-search" className="text-xs text-muted">
          Search
        </label>
        <div className="relative">
          <input
            id="catalog-search"
            type="search"
            value={values.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search you want to read here"
            className="w-full h-10 pl-3 pr-9 bg-field text-text text-sm rounded-none border-0 border-b border-[#8d8d8d] focus:border-primary placeholder:text-muted-2 focus:outline-none"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-4 h-4 text-muted-2 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
      </div>

      <Select
        label="Language"
        value={values.language}
        onChange={(e) => onChange({ language: e.target.value })}
      >
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </Select>

      <Select
        label="Format (Paperback, ebook etc)"
        value={values.format}
        onChange={(e) => onChange({ format: e.target.value as BookFormat | 'All' })}
      >
        {formatOptions.map((fmt) => (
          <option key={fmt} value={fmt}>
            {fmt}
          </option>
        ))}
      </Select>

      <Select
        label="Price Range"
        value={values.price}
        onChange={(e) => onChange({ price: e.target.value as PriceRange })}
      >
        {priceRangeOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>

      <Select
        label="Sort by"
        value={values.sort}
        onChange={(e) => onChange({ sort: e.target.value as SortOption })}
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  )
}
