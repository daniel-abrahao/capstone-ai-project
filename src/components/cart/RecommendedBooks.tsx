import { useOrders } from '../../hooks'
import { recommendBooks } from '../../services/orderService'
import { BookSection } from '../catalog/BookSection'

export function RecommendedBooks({ excludeBookIds }: { excludeBookIds: string[] }) {
  const { orders } = useOrders()
  const recommended = recommendBooks(orders, excludeBookIds, 3)

  return <BookSection title="Recommended for you" books={recommended} />
}
