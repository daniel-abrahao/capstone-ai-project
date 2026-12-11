import { Link, useLocation } from 'react-router'
import { Layout } from '../components/layout/Layout'

export default function PlaceholderPage() {
  const { pathname } = useLocation()
  const title = pathname.includes('wishlist')
    ? 'My Wishlist'
    : pathname.includes('writers')
      ? 'My Writers'
      : 'Coming soon'

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-surface border border-border p-8 space-y-4">
          <h1 className="text-2xl font-light text-text">{title}</h1>
          <p className="text-sm text-muted">
            This section is coming soon. Meanwhile, explore our book catalogue.
          </p>
          <Link
            to="/"
            className="inline-block bg-primary hover:bg-primary-hover text-white no-underline px-4 py-2.5 text-sm transition-colors"
          >
            Back to Catalogue
          </Link>
        </div>
      </div>
    </Layout>
  )
}
