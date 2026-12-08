import { BrowserRouter, Route, Routes } from 'react-router'
import CartPage from './pages/CartPage.tsx'
import CatalogPage from './pages/CatalogPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import OrderSuccessPage from './pages/OrderSuccessPage.tsx'
import OrdersPage from './pages/OrdersPage.tsx'
import PaymentPage from './pages/PaymentPage.tsx'
import PlaceholderPage from './pages/PlaceholderPage.tsx'
import ProductPage from './pages/ProductPage.tsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/wishlist" element={<PlaceholderPage />} />
        <Route path="/writers" element={<PlaceholderPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
