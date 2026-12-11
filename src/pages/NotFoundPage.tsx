import { Link } from 'react-router'
import { Layout } from '../components/layout/Layout'

export default function NotFoundPage() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-surface border border-border p-8 space-y-4">
          <h1 className="text-2xl font-light text-text">Page not found</h1>
          <p className="text-sm text-muted">
            The page you are looking for does not exist or has been moved.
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
