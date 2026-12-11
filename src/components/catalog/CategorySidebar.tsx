import { useState } from 'react'
import { ALL_CATEGORIES, categories } from '../../data/categories'

export type CategorySidebarProps = {
  activeCategory: string
  onSelectCategory: (category: string) => void
}

export function CategorySidebar({ activeCategory, onSelectCategory }: CategorySidebarProps) {
  const [openMobile, setOpenMobile] = useState(false)
  const current = activeCategory || ALL_CATEGORIES

  return (
    <aside aria-label="Book categories" className="w-full lg:w-56 shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-bg">
      <div className="lg:hidden flex items-center justify-between px-4 py-3">
        <span className="text-xs uppercase tracking-wider text-muted">
          Category: <strong className="text-text font-semibold">{current}</strong>
        </span>
        <button
          type="button"
          aria-expanded={openMobile}
          onClick={() => setOpenMobile((v) => !v)}
          className="text-xs text-link bg-transparent border border-border px-2.5 py-1"
        >
          {openMobile ? 'Hide' : 'Categories'}
        </button>
      </div>

      <nav className={`${openMobile ? 'block' : 'hidden'} lg:block py-2`}>
        <ul className="list-none m-0 p-0">
          {categories.map((category) => {
            const isActive = current === category
            return (
              <li key={category}>
                <button
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => {
                    onSelectCategory(category)
                    setOpenMobile(false)
                  }}
                  className={`w-full text-left px-4 py-2 text-sm border-0 border-l-4 transition-colors ${
                    isActive
                      ? 'border-primary bg-surface text-text font-semibold'
                      : 'border-transparent bg-transparent text-muted hover:text-text hover:bg-surface/60'
                  }`}
                >
                  {category}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
