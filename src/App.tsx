import { BrowserRouter, Route, Routes } from 'react-router'
import { CartProvider } from './context/CartContext.tsx'
import { CheckoutProvider } from './context/CheckoutContext.tsx'
import { OrderProvider } from './context/OrderContext.tsx'
import { WishlistProvider } from './context/WishlistContext.tsx'
import CartPage from './pages/CartPage.tsx'
import CatalogPage from './pages/CatalogPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import OrderSuccessPage from './pages/OrderSuccessPage.tsx'
import OrdersPage from './pages/OrdersPage.tsx'
import PaymentPage from './pages/PaymentPage.tsx'
import PlaceholderPage from './pages/PlaceholderPage.tsx'
import ProductPage from './pages/ProductPage.tsx'
import WishlistPage from './pages/WishlistPage.tsx'

function App() {
  return (
    <OrderProvider>
      <CartProvider>
        <WishlistProvider>
          <CheckoutProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<CatalogPage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/payment" element={<PaymentPage />} />
                <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/writers" element={<PlaceholderPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </BrowserRouter>
          </CheckoutProvider>
        </WishlistProvider>
      </CartProvider>
    </OrderProvider>
  )
}

export default App
