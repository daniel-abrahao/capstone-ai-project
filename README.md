# Book Worm (E-Bookstore)

Single-page e-bookstore built with React 19, TypeScript, Vite, Tailwind CSS v4 and React Router. Data is mocked in memory and persisted locally in `localStorage` (see [`feature-plan/implementation-plan.md`](feature-plan/implementation-plan.md)).

## Features

- **Catalogue (`/`)**: 20-category sidebar, 5-control filter bar (search, language, format, price range, sort) synced with URL query params, active filter chips, and curated sections (*Recommended for You*, *Bestsellers this Month*, *New Launches*).
- **Product Page (`/product/:id`)**: front/back book covers, author/publisher/category links, stock badge, *Add to Cart* and *Add to Wishlist* toggles, *About the writer*, *Related Reads*, and local review submission (100-char limit + 1–5 star rating).
- **Shopping Cart & Checkout (`/cart`)**: quantity stepper, item removal, delivery address form with *Use Saved Address* prefill and validation, coupon (`BOOK100`), gift points redemption, and order-history-based recommendations.
- **Payment (`/payment`)**: modal over illustrated background with *Credit Card*, *Debit card*, *UPI*, and *Wallet* tabs, form validation, mock failure (`0000-0000-0000-0000`), and route guards.
- **Order Confirmation (`/order-success/:orderId`)** & **Order History (`/orders`)**: purchase confirmation modal and past orders list with *Buy it again*.

## Project Structure

```text
src/
  components/   # layout/, ui/, catalog/, product/, cart/, payment/
  context/      # CartContext, OrderContext, WishlistContext, CheckoutContext
  data/         # Mock books, authors, categories, reviews, orders, coupons, savedAddress
  hooks/        # Typed context hooks (useCart, useOrders, useWishlist, useCheckout)
  pages/        # Route-level screens
  services/     # catalogService, orderService, delay
  types/        # Shared TypeScript domain types
  utils/        # formatCurrency, calculateTotals, deliveryDate, validators
```

## Scripts

```bash
npm install       # install dependencies
npm run dev       # start the dev server
npm test          # run unit & integration tests (Vitest + Testing Library)
npm run lint      # lint with oxlint
npm run build     # type-check and build for production (tsc -b && vite build)
npm run preview   # preview the production build
```
