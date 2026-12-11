import { Navigate, useNavigate, useParams } from 'react-router'
import { BookCard } from '../components/catalog/BookCard'
import { ModalLayout } from '../components/layout/ModalLayout'
import { Button } from '../components/ui/Button'
import { books } from '../data/books'
import { useOrders } from '../hooks'
import type { Book } from '../types'

export default function OrderSuccessPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()
  const { getOrderById } = useOrders()

  const order = orderId ? getOrderById(orderId) : undefined
  if (!order) {
    return <Navigate to="/" replace />
  }

  const purchasedBooks = order.items
    .map((item) => books.find((b) => b.id === item.bookId))
    .filter((b): b is Book => b !== undefined)

  return (
    <ModalLayout maxWidthClass="max-w-[856px]">
      <div className="space-y-6">
        <div role="status" className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-success text-white flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="text-xl font-light text-text m-0">
            Your purchase of the following reads is successful
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {purchasedBooks.map((book) => (
            <BookCard key={book.id} book={book} showAddToCart={false} />
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <Button
            variant="primary"
            onClick={() => navigate('/')}
            icon={
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            }
          >
            Continue your Shopping
          </Button>
        </div>
      </div>
    </ModalLayout>
  )
}
