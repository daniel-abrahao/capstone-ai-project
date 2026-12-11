import { Link, NavLink } from 'react-router'
import { useCart } from '../../hooks'

export function AppHeader() {
  const { count } = useCart()

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `no-underline text-sm px-2 py-1 transition-colors ${
      isActive ? 'text-text font-semibold' : 'text-muted hover:text-text'
    }`

  return (
    <header className="h-12 bg-bg border-b border-border px-4 md:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 no-underline text-text font-semibold text-sm tracking-tight hover:text-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5 text-text shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <span>Book Worm</span>
        </Link>

        <span aria-hidden="true" className="h-5 w-px bg-border hidden sm:inline-block" />

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-3">
          <NavLink to="/orders" className={navLinkClass}>
            My Orders
          </NavLink>
          <NavLink to="/wishlist" className={navLinkClass}>
            My Wishlist
          </NavLink>
          <NavLink to="/writers" className={navLinkClass}>
            My Writers
          </NavLink>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/cart"
          aria-label={`Shopping cart${count > 0 ? `, ${count} items` : ''}`}
          className="relative no-underline text-text hover:text-white p-1"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {count > 0 && (
            <span
              data-testid="cart-badge"
              className="absolute -top-1 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-danger text-white text-[10px] font-semibold leading-4 text-center"
            >
              {count}
            </span>
          )}
        </Link>

        <button
          type="button"
          aria-label="User profile"
          className="text-text hover:text-white p-1 bg-transparent border-0"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="10" r="3" />
            <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
          </svg>
        </button>
      </div>
    </header>
  )
}
