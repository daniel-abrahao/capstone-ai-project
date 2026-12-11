# Book Worm (E-Bookstore) – Implementation Plan

Source material: [`reqs.txt`](reqs.txt) and the five mockups in this folder:
[`catalogo.png`](catalogo.png), [`product page.png`](<product page.png>), [`shopping cart.png`](<shopping cart.png>), [`payment screen.png`](<payment screen.png>), [`successful payment.png`](<successful payment.png>).

> Track progress by ticking the checkboxes (`- [x]`) in the **Todo List** (§6) as each task is finished.
> The mockups were analysed one by one (one sub-agent per image); the findings are consolidated in §2.

---

## 1. Context and decisions

### 1.1 Repository state
- Scaffolded with `npm create vite@latest . -- --template react-ts` (React 19, TypeScript, Vite 8, oxlint).
- `src/` still holds the Vite starter (`App.tsx`, `App.css`, `index.css`, `assets/`).
- `tsconfig.app.json`: `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals/Parameters` → use `import type`, no `enum`, no constructor parameter properties.
- Lint: `npm run lint` (oxlint). Build: `npm run build` (`tsc -b && vite build`).

### 1.2 Decisions
| # | Topic | Decision | Reason |
|---|-------|----------|--------|
| 1 | Framework | **React + Vite + React Router** (SPA). **Confirmed: Next.js is not required.** | Repo already on Vite; mocked backend, no SSR/SEO need. |
| 2 | Mockups | Brand **"Book Worm"**, dark IBM-Carbon-like look (square corners, IBM Plex Sans). | Observed in all 5 images (see §2 and §3.4). |
| 3 | Backend | Typed in-memory mock "API" (async functions with small delay). | Requirement: hardcoded data in 1st iteration. Swapping later only touches `src/services/`. |
| 4 | Persistence | Cart, orders, gift points, wishlist and reviews in React Context + `localStorage`. | Keeps demo state across reloads. |
| 5 | Currency | **INR (₹)**, as in the mockups. Cart lines show no decimals; Grand Total rows show 2 decimals (`₹508.00`) except Discount/Total (`₹100`, `₹470`) – use one `formatCurrency` and keep decimals only when needed, **unless** pixel parity is requested. | Mockup is inconsistent. |
| 6 | Book covers | No cover image files were provided. Render covers with a `BookCover` component (colour, title, author per book, matching the mockups). Drop real images in `public/covers/` later if available. | Avoids inventing assets. |
| 7 | Language | UI copy in English (as in mockups). | – |
| 8 | Fonts | IBM Plex Sans via `@fontsource/ibm-plex-sans` (npm, bundled, no external requests). | Matches mockups. |

### 1.3 Tech stack
- React 19 + TypeScript, Vite 8
- Tailwind CSS v4 (`tailwindcss` + `@tailwindcss/vite`)
- `react-router` for routing
- State: React Context + `useReducer`
- Tests (recommended): Vitest + React Testing Library

### 1.4 Commit guidelines
- **Format:** Semantic / Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `chore:`, `docs:`, `style:`).
- **Structure:** Title only — **no description or commit body** (e.g., `feat(catalog): add filter bar controls`).
- **Granularity & Quality:** Commits must be small, cohesive, and make logical sense on their own.
- **Cadence:** Commit at each individual step/task of every phase as it is implemented (do not batch an entire phase into one commit).

---

## 2. What the mockups show (consolidated)

All screens share the **top navigation bar**: book icon + **Book Worm** | divider | `My Orders`, `My Wishlist`, `My Writers` … (right) cart icon with red count badge, user-circle icon. Height ≈ 48–50 px, bottom border `#393939`.

### 2.1 Catalogue (`catalogo.png`)
- **Left sidebar** with 20 categories, `All` active (highlighted with left blue bar): All, Romance, Mystery, Science Fiction, Fantasy, Historical, Biography, Self-help, Memoir, Travel, Cooking, Children's, Young Adult, Comics & Graphic Novels, Poetry, Drama, Science, Philosophy, Religion, Language Learning.
- **Filter bar** (5 controls, labelled fields): *Search you want to read here* (search input with magnifier), *Language* (All), *Format (Paperback, ebook etc)* (All), *Price Range* (All), *Sort by* (Relevance).
- **Three sections**, each a 3-column grid of horizontal cards: **Recommended for You**, **Bestsellers this Month**, **New Launches** (3 books each → 9 books).
- **Book card**: cover (left, ≈147×220) + title, `by <author link>`, 2-line description, format, category links (comma separated), bold price, `Delivery by **Mon, 21 Jul**`.
- Books in the mockup: The Art of Focus (Arjun Patel, ₹399), The Art of Learning (Raj Patel, ₹259), The Path to Success (James Wright, ₹359), The Midnight Hour (James Adams, ₹299), Beneath the Stars (Jessica Martin, ₹499, Hard Cover), The Final Frontier (Laura Mitchell, ₹359), Joy of Minimalism (Daniel Reed, ₹149), The Vanishing House (Clara Nelson, eBook, ₹99), The Lost Kitten (Emilly Parker, Hardcover, ₹339).

### 2.2 Product page (`product page.png`)
- Breadcrumb: `Home / Non-Fiction / Self Help` (last item is plain text).
- Two columns: **left (~75 %)** and **right sidebar "Related Reads"** (~25 %, separated by a vertical divider, 3 stacked horizontal book cards).
- Left column: front + back cover, info panel (title, `by` author link, description, `Published by:` publisher link (ABC Publishers), format, category links, large price ₹149, `Delivery by Mon, 21 Jul`, buttons **Add to Cart** (primary blue, cart-plus icon) and **Add to Wishlist** (grey, bookmark-plus icon), meta row: Language *English*, Rating (5 stars), Sells *145 copies sold*).
- **About the writer** (circular photo, name, 2-paragraph bio).
- **Reviews**: "Leave Your Review" textarea with `0/100` counter, 5 clickable stars, **Submit** button; list of existing reviews (author, text, stars).
- No quantity selector and no stock indicator on this page.

### 2.3 Shopping cart + checkout (`shopping cart.png`) – one page
- Breadcrumb `Home / Non-Fiction / Self Help / Joy of Minimalism / Checkout /` and page title **Shopping Cart**.
- **Cart items panel**: book cards side by side (cover, title, author, description, format, categories, price, delivery, **quantity stepper** `1 | − | +`).
- **Address card** (left, ~60 %): "Use Saved Address" checkbox; fields First Name, Last Name, Address, e-mail, City, Pin, Phone Number (country code select `+91` + number), State, Country (select, India).
- **Grand Total card** (right, ~40 %): decorative illustration + rows `Price (2 items) ₹508.00`, `Tax ₹62.00`, `Delivery Charges Free`, coupon input (`Apply Coupon`) + **Apply**, `Discount ₹100`, **Total Amount ₹470**, **Pay Now** button.
- Math: 149 + 359 = 508; 508 + 62 − 100 = 470.
- **Not in the mockup but required by `reqs.txt`:** recommendations based on order history, remove-item control, gift points redemption → added by this plan (see §3.3).

### 2.4 Payment screen (`payment screen.png`)
- Full-page decorative illustrated background (navy with books/shapes) + **centered modal card** (~540 px):
  - Header: **Complete Payment** (left) · **Payable Amount: ₹580** (right, bold).
  - Left vertical tabs: **Credit Card** (active, blue left bar), **Debit card**, **UPI**, **Wallet**.
  - Right: form `Card Number` (`XXXX-XXXX-XXXX-XXXX`), `Name on Card`, `CVV` (`XXX`), `Date of Expiry` (`MM/YYYY`) and **Pay Now** (blue, card icon).
- No address or gift-points UI on this screen. (₹580 does not match the cart's ₹470 – the real screen will show the computed total.)

### 2.5 Successful payment (`successful payment.png`)
- Same illustrated background + centered dark card (~856 px): green check circle, text **"Your purchase of the following reads is successful"**, the purchased books as two-column cards (same card as catalogue), centered blue button **Continue your Shopping** (book icon).
- No order number, totals, address or payment method shown.

---

## 3. Scope and architecture

### 3.1 Routes
| Route | Screen | Mockup |
|-------|--------|--------|
| `/` | Catalogue (query: `category`, `q`, `language`, `format`, `price`, `sort`, `publisher`, `author`) | `catalogo.png` |
| `/product/:id` | Product page | `product page.png` |
| `/cart` | Shopping Cart (items + address + Grand Total + recommendations) | `shopping cart.png` |
| `/payment` | Payment modal over illustrated background | `payment screen.png` |
| `/order-success/:orderId` | Purchase confirmation modal | `successful payment.png` |
| `/orders` | My Orders with **Buy it again** (required by `reqs.txt`, not mocked) | – |
| `/wishlist`, `/writers` | Placeholder "coming soon" page (nav links exist in the mockups but are not in `reqs.txt`) | – |
| `*` | Not found | – |

### 3.2 Mapping `reqs.txt` → UI
| Requirement | Where |
|-------------|-------|
| Landing page with availability of books | `/` sections (Recommended / Bestsellers / New Launches); out-of-stock books show a badge |
| Select category / category catalogue | Sidebar (URL `?category=`) |
| Browse the brands | Publisher link on product page → `/?publisher=`; active filter chip with clear action |
| Select product / related products | Card click → product page; **Related Reads** sidebar |
| Order history with Buy it again | `/orders` + "Buy it again" button (adds items to cart) |
| Add to basket | Product page + catalogue/related/recommended cards |
| Recommends items based on order history | "Recommended for you" strip on `/cart` (same category/author as past orders, excluding items in cart; fallback: top-rated) |
| Select delivery address | Address card (saved address checkbox + form) |
| Redeem gift points | Row inside Grand Total card (balance, input, validation) |
| Initiate payment with the right option / complete payment | Payment modal tabs + Pay Now |
| Confirmation on purchase | Success modal |

### 3.3 Business rules (mock)
- **Totals** = subtotal + tax − coupon discount − gift-points discount (+ delivery). Tax = 12 % of subtotal rounded to the nearest rupee (mock; the mockup's ₹62 is hardcoded). Delivery is **Free** (mock constant). Coupon: hardcoded code (e.g. `BOOK100` → ₹100 off). Gift points: 1 point = ₹1, balance e.g. 200 pts, cannot exceed balance or the remaining payable amount. Total never below 0.
- **Delivery date** = today + 5 days, formatted `Ddd, DD Mon`.
- **Pay Now (cart)**: validates the address form (required fields, e-mail format, 6-digit pin, 10-digit phone) → navigates to `/payment` carrying the computed totals.
- **Pay Now (payment)**: validates the selected method's form (card 16 digits, CVV 3 digits, expiry `MM/YYYY` in the future; UPI id; wallet selection) → mock success after ~1 s (a special card number triggers an error state) → creates `Order`, deducts gift points, clears cart → `/order-success/:orderId`.
- **Guards**: `/payment` requires non-empty cart + validated address; `/order-success/:id` requires an existing order; otherwise redirect.
- **Cart badge** in the header shows total quantity.
- **Reviews**: max 100 characters, rating 1–5 required, stored locally per book.

### 3.4 Dark theme tokens (Tailwind `@theme`)
| Token | Value |
|-------|-------|
| `--color-bg` | `#161616` |
| `--color-surface` | `#262626` |
| `--color-field` | `#393939` (inputs, bottom border `#8d8d8d`) |
| `--color-border` | `#393939` |
| `--color-text` | `#f4f4f4` |
| `--color-muted` | `#c6c6c6` / `#a8a8a8` |
| `--color-link` | `#78a9ff` (underlined) |
| `--color-primary` / hover | `#0f62fe` / `#0353e9` |
| `--color-secondary` | `#6f6f6f` |
| `--color-star` | `#f1c21b` |
| `--color-danger` (badge) | `#da1e28` |
| `--color-success` | `#24a148` |
| Radius | `0` everywhere except avatar and badge (`rounded-full`) |
| Font | IBM Plex Sans; h1 22–24 px light, body 14 px, meta 12–13 px, prices bold |

### 3.5 Folder structure
```
src/
  main.tsx, App.tsx, index.css
  types/            # Book, Category, Author, Review, CartItem, Address, PaymentMethod, Order
  data/             # categories, books, authors, reviews, orders, savedAddress, coupons
  services/         # catalogService, orderService, checkoutService (async mocks)
  context/          # CartContext, OrderContext, WishlistContext, CheckoutContext
  hooks/
  components/
    layout/         # AppHeader, Layout, CategorySidebar, Breadcrumb, ModalLayout (illustrated background)
    ui/             # Button, Field, Select, QuantityStepper, StarRating, BookCover, BookLink, Illustration
    catalog/        # FilterBar, BookCard, BookSection
    product/        # ProductInfo, AuthorBio, ReviewForm, ReviewList, RelatedReads
    cart/           # CartItemCard, AddressForm, GrandTotal, RecommendedBooks
    payment/        # PaymentMethodTabs, CardForm, UpiForm, WalletForm
  pages/            # CatalogPage, ProductPage, CartPage, PaymentPage, OrderSuccessPage, OrdersPage, PlaceholderPage, NotFoundPage
  utils/            # formatCurrency, calculateTotals, deliveryDate, validators
```

### 3.6 Data model (no `enum`)
```ts
type Book = { id; title; authorId; publisher; categories: string[]; sidebarCategory: string; format: 'Paperback'|'Hard Cover'|'eBook'; language; description; price; rating; copiesSold; stock; section: 'recommended'|'bestseller'|'new'|null; cover: { bg; fg; subtitle? }; relatedIds: string[] }
type Author = { id; name; bio: string[]; photo? }
type Review = { id; bookId; author; text; rating }
type CartItem = { bookId; quantity }
type Address = { firstName; lastName; line; email; city; pin; phoneCode; phone; state; country }
type PaymentMethod = 'credit-card' | 'debit-card' | 'upi' | 'wallet'
type Order = { id; items: { bookId; quantity; unitPrice }[]; address; paymentMethod; subtotal; tax; discount; giftPointsUsed; total; createdAt }
```

---

## 4. Definition of done
- All five mockup screens reproduced faithfully (layout, text, colours) with mocked data; `reqs.txt` features not in the mockups (order history, recommendations, gift points, brand/publisher browsing) are present.
- TypeScript only, no `any`, compliant with the project's `tsconfig`.
- `npm run lint` and `npm run build` finish with no errors or warnings.
- Every item in §6 is checked and committed following the semantic commit guidelines (§1.4).

## 5. Milestones
1. **M1 – Foundation:** Phases 0–2
2. **M2 – Browse & select:** Phases 3–5
3. **M3 – Buy:** Phases 6–9
4. **M4 – Hardening:** Phase 10

## 6. Todo List

### Phase 0 – Project setup
- [x] 0.1 Remove Vite starter content (`App.css`, demo markup in `App.tsx`, unused assets)
- [x] 0.2 Install and configure Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`; plugin in `vite.config.ts`; `@import "tailwindcss"` in `index.css`)
- [x] 0.3 Install `@fontsource/ibm-plex-sans`; define dark theme tokens (`@theme`, §3.4) and base styles in `index.css`
- [x] 0.4 Install `react-router`; set up router + route table (§3.1) in `App.tsx`
- [x] 0.5 Create the folder structure from §3.5
- [x] 0.6 Update `index.html` (title "Book Worm", `lang="en"`, favicon) and `README.md` (run/build/lint)
- [x] 0.7 (Optional) Add Vitest + React Testing Library and a `test` script

### Phase 1 – Domain, mock data and services
- [x] 1.1 Define types in `src/types/`
- [x] 1.2 Mock data: the 20 sidebar categories, ≥ 9 mockup books (+ extra books so related/recommended/filters have content), authors with bio, reviews, one saved address, seeded order history, gift-point balance, coupon `BOOK100`
- [x] 1.3 `catalogService`: list with filters (category, search, language, format, price range, publisher, author), sort (Relevance, Price asc/desc, Newest, Rating), get by id, related books, sections
- [x] 1.4 `orderService`: list history, create order; recommendation helper based on order history
- [x] 1.5 Utils: `formatCurrency` (₹), `calculateTotals` (subtotal, tax, delivery, coupon, gift points), `deliveryDate`, form validators
- [x] 1.6 Unit tests for filters/sort, related, recommendations, totals and validators

### Phase 2 – State management
- [x] 2.1 `CartContext` (add, remove, update quantity, clear, count) + `localStorage`
- [x] 2.2 `OrderContext` (history, add order, gift points balance) + `localStorage`
- [x] 2.3 `WishlistContext` and `CheckoutContext` (validated address, applied coupon, points to redeem, totals handed to payment)
- [x] 2.4 Wrap the app with providers; expose typed hooks (`useCart`, `useOrders`, `useWishlist`, `useCheckout`)

### Phase 3 – Shared layout and UI components
- [x] 3.1 `AppHeader` (logo, nav links, cart icon + badge, user icon) and `Layout`
- [x] 3.2 `Breadcrumb`
- [x] 3.3 UI primitives: `Button` (primary/secondary, label left + icon right), `Field`/`Select` (labelled, filled, bottom border), `QuantityStepper`, `StarRating` (display + input), `BookCover`, link styles
- [x] 3.4 `ModalLayout` with illustrated background (inline SVG books/shapes) + centered card
- [x] 3.5 `PlaceholderPage` (wishlist/writers) and `NotFoundPage`

### Phase 4 – Catalogue page (`/`)
- [ ] 4.1 `CategorySidebar` (20 categories, active state, synced with `?category=`)
- [ ] 4.2 `FilterBar` (search, Language, Format, Price Range, Sort by) synced with URL
- [ ] 4.3 `BookCard` (cover, title, author link, description, format, category links, price, delivery date, add-to-cart) and `BookSection` 3-column responsive grid
- [ ] 4.4 Sections **Recommended for You**, **Bestsellers this Month**, **New Launches**; filtered/category view as a single results grid
- [ ] 4.5 Publisher/author/category link behaviour with an active-filter chip + clear
- [ ] 4.6 Empty-results state

### Phase 5 – Product page (`/product/:id`)
- [ ] 5.1 Breadcrumb + two-column layout with **Related Reads** sidebar
- [ ] 5.2 `ProductInfo`: front/back covers, details, publisher/category/author links, price, delivery, meta row (language, rating, copies sold)
- [ ] 5.3 **Add to Cart** (updates badge, feedback) and **Add to Wishlist** (toggle)
- [ ] 5.4 `AuthorBio` section
- [ ] 5.5 Reviews: `ReviewForm` (0/100 counter, star input, Submit disabled until valid) and `ReviewList`
- [ ] 5.6 Unknown id → not-found state

### Phase 6 – Shopping Cart page (`/cart`)
- [ ] 6.1 `CartItemCard` with `QuantityStepper` (min 1) and a remove control
- [ ] 6.2 `AddressForm` (all fields, "Use Saved Address" prefill, validation with accessible messages)
- [ ] 6.3 `GrandTotal` card (Price (n items), Tax, Delivery Charges, coupon + Apply, **gift points redemption**, Discount, Total Amount, decorative illustration)
- [ ] 6.4 **Pay Now** → validate address → navigate to `/payment`
- [ ] 6.5 `RecommendedBooks` based on order history (add-to-cart inline)
- [ ] 6.6 Empty cart state with link to the catalogue

### Phase 7 – Payment screen (`/payment`)
- [ ] 7.1 Modal over illustrated background: header "Complete Payment" + "Payable Amount: ₹{total}"
- [ ] 7.2 `PaymentMethodTabs` (Credit Card, Debit card, UPI, Wallet) with active blue bar
- [ ] 7.3 `CardForm` (Card Number auto-formatted, Name on Card, CVV, Date of Expiry `MM/YYYY`) with validation; `UpiForm`; `WalletForm`
- [ ] 7.4 **Pay Now**: loading state, mock success and mock failure path
- [ ] 7.5 On success: create order, deduct gift points, clear cart, navigate to `/order-success/:orderId`
- [ ] 7.6 Guard: redirect to `/cart` when cart empty or address not validated

### Phase 8 – Purchase confirmation (`/order-success/:orderId`)
- [ ] 8.1 Modal with green check, "Your purchase of the following reads is successful" (`role="status"`)
- [ ] 8.2 Purchased books in a two-column card grid
- [ ] 8.3 **Continue your Shopping** button → `/`
- [ ] 8.4 Guard for unknown/missing order id

### Phase 9 – Order history (`/orders`)
- [ ] 9.1 List of past orders (seeded + newly created) with items and totals
- [ ] 9.2 **Buy it again** (adds the items to the cart, updates badge)
- [ ] 9.3 Empty-state

### Phase 10 – Quality, accessibility and polish
- [ ] 10.1 Visual comparison of each screen against its mockup (layout, spacing, colours, text)
- [ ] 10.2 Responsive pass (grids collapse to 1–2 columns; sidebar becomes collapsible)
- [ ] 10.3 Accessibility pass (landmarks, labels, keyboard navigation, focus rings, contrast, alt/`aria` on icons)
- [ ] 10.4 Tests for cart flow, totals, coupon/gift points and checkout validation
- [ ] 10.5 `npm run lint` clean (oxlint)
- [ ] 10.6 `npm run build` passes (`tsc -b && vite build`)
- [ ] 10.7 Manual walkthrough: browse → product → cart → address → Pay Now → payment → success → My Orders → Buy it again
- [ ] 10.8 Update `README.md` with features, structure and how to run

---

## 7. Risks and open questions
- **Mockup inconsistencies** (handled by the decisions above): payment screen shows ₹580 vs cart ₹470; address field labelled "Address" with placeholder "Address Line 2"; author "Emilly Parker" vs cover "Emily Parker"; currency decimals differ between rows.
- **Features in the mockups outside `reqs.txt`:** Wishlist, My Writers, Reviews, author bio. Reviews and bio are implemented (visible in the product page); Wishlist/Writers pages are placeholders – confirm whether they should be built.
- **Features in `reqs.txt` not in the mockups:** order history, recommendations, gift points, brand browsing – designed to follow the same visual language.
- **Cover/author images:** none provided; generated placeholders are used.
- Tax rate, coupon code, gift-point value and delivery rule are mock assumptions and live in `data/` and `utils/`.
