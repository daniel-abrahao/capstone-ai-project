import { useState } from 'react'
import { Link } from 'react-router'
import { Breadcrumb } from '../components/layout/Breadcrumb'
import { Layout } from '../components/layout/Layout'
import { BookCover } from '../components/ui/BookCover'
import { Button } from '../components/ui/Button'
import { books } from '../data/books'
import { useCart, useOrders } from '../hooks'
import { findAuthor } from '../services/catalogService'
import type { Order } from '../types'
import { formatCurrency } from '../utils/formatCurrency'

export default function OrdersPage() {
  const { orders } = useOrders()
  const { addItem } = useCart()
  const [reorderedId, setReorderedId] = useState<string | null>(null)

  const handleBuyAgain = (order: Order) => {
    for (const item of order.items) {
      addItem(item.bookId, item.quantity)
    }
    setReorderedId(order.id)
    window.setTimeout(() => {
      setReorderedId((current) => (current === order.id ? null : current))
    }, 1800)
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-6">
        <div>
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'My Orders' }]} />
          <h1 className="text-2xl font-light text-text m-0">My Orders</h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-surface border border-border p-10 text-center space-y-4">
            <p className="text-base text-text m-0">You have not placed any orders yet.</p>
            <Link
              to="/"
              className="inline-block bg-primary hover:bg-primary-hover text-white no-underline px-4 py-2.5 text-sm transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <ul className="list-none p-0 m-0 space-y-4">
            {orders.map((order) => {
              const dateLabel = new Date(order.createdAt).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })
              const isAdded = reorderedId === order.id

              return (
                <li key={order.id} className="bg-surface border border-border p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-border">
                    <div className="flex flex-wrap items-center gap-6 text-xs text-muted">
                      <div>
                        <span className="block text-muted-2">Order ID</span>
                        <strong className="text-sm text-text font-semibold">{order.id}</strong>
                      </div>
                      <div>
                        <span className="block text-muted-2">Placed on</span>
                        <span className="text-text">{dateLabel}</span>
                      </div>
                      <div>
                        <span className="block text-muted-2">Total</span>
                        <strong className="text-sm text-text font-bold">
                          {formatCurrency(order.total)}
                        </strong>
                      </div>
                    </div>

                    <Button variant="primary" onClick={() => handleBuyAgain(order)}>
                      {isAdded ? 'Added to Cart' : 'Buy it again'}
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {order.items.map((item) => {
                      const book = books.find((b) => b.id === item.bookId)
                      if (!book) return null
                      const authorName = findAuthor(book.authorId)?.name ?? 'Unknown Author'
                      return (
                        <div key={item.bookId} className="flex gap-3 items-center bg-bg p-3 border border-border">
                          <Link to={`/product/${book.id}`} className="no-underline shrink-0">
                            <BookCover
                              title={book.title}
                              authorName={authorName}
                              cover={book.cover}
                              size="sm"
                            />
                          </Link>
                          <div className="min-w-0 space-y-1">
                            <Link
                              to={`/product/${book.id}`}
                              className="text-sm font-semibold text-text no-underline hover:text-link hover:underline block truncate"
                            >
                              {book.title}
                            </Link>
                            <p className="text-xs text-muted m-0">Qty: {item.quantity}</p>
                            <p className="text-xs font-bold text-text m-0">
                              {formatCurrency(item.unitPrice)}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </Layout>
  )
}
