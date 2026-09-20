# Apparel E-commerce Backend

A REST API backend for an apparel (clothing/shoes/hats) e-commerce site, built for a React frontend practice project.

**Stack:** Node.js, Express, MongoDB (Mongoose), JWT authentication, bcrypt password hashing, and a mocked payment flow (no real payment gateway).

---

## 1. Setup

```bash
cd ecommerce-backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — point this at a local MongoDB instance (`mongodb://127.0.0.1:27017/apparel-ecommerce`) or a MongoDB Atlas connection string.
- `JWT_SECRET` — set this to any long random string.
- `CLIENT_URL` — your React app's URL (for CORS), e.g. `http://localhost:5173` for Vite or `http://localhost:3000` for CRA.

Start MongoDB locally (if not using Atlas), then run:

```bash
npm run dev      # starts with nodemon (auto-restart)
# or
npm start        # plain node
```

The API will be running at `http://localhost:5000`. Health check: `GET /api/health`.

### Seed sample data (optional, recommended)

```bash
npm run seed
```

This creates:
- An admin account (`admin@example.com` / `Admin@12345` by default — change these in `.env`)
- 6 sample apparel products (t-shirt, jeans, sneakers, boots, cap, beanie) with size/color variants and stock
- 2 sample coupons (`WELCOME10`, `FLAT200`)

To wipe seeded/test data (keeps admin accounts): `npm run seed:destroy`

---

## 2. Project structure

```
ecommerce-backend/
├── config/db.js              MongoDB connection
├── models/                   Mongoose schemas (User, Product, Cart, Wishlist, Coupon, Order)
├── middleware/                JWT auth (protect/admin), centralized error handler
├── controllers/               Route logic, one file per resource
├── routes/                    Express routers, one file per resource
├── utils/
│   ├── generateToken.js       Signs JWT + sets httpOnly cookie
│   └── seeder.js              Sample data importer/destroyer
├── server.js                  App entry point
└── .env.example
```

---

## 3. Authentication

JWT is returned **both** in the JSON response body (`token`) and as an `httpOnly` cookie named `jwt`. Use whichever fits your React setup:
- **Header-based (recommended for SPA + separate domains):** store `token` from the login/register response (e.g. in memory or `localStorage`) and send `Authorization: Bearer <token>` on every request.
- **Cookie-based:** send requests with `credentials: 'include'` (fetch) or `withCredentials: true` (axios); the cookie is sent automatically.

Roles: every user has `role: 'user'` or `role: 'admin'`. Admin-only routes check `req.user.role === 'admin'`.

---

## 4. API Reference

All responses follow `{ success: boolean, ...data }` or `{ success: false, message }` on error.

### Auth — `/api/auth`
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Create account `{ name, email, password }` |
| POST | `/login` | Public | Login `{ email, password }` |
| POST | `/logout` | Private | Clears auth cookie |
| GET | `/me` | Private | Get own profile |
| PUT | `/me` | Private | Update name/phone/avatar |
| PUT | `/change-password` | Private | `{ currentPassword, newPassword }` |
| POST | `/addresses` | Private | Add a shipping address |
| PUT | `/addresses/:addressId` | Private | Update an address |
| DELETE | `/addresses/:addressId` | Private | Delete an address |

### Products — `/api/products`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List products. Query: `keyword, category, subCategory, brand, gender, minPrice, maxPrice, size, color, rating, sort, page, limit` |
| GET | `/featured` | Public | Featured products for homepage |
| GET | `/filters` | Public | Distinct categories/brands (for filter UI) |
| GET | `/:id` | Public | Single product with reviews |
| POST | `/:id/reviews` | Private | Add a review `{ rating, comment }` |
| POST | `/` | Admin | Create product |
| PUT | `/:id` | Admin | Update product |
| DELETE | `/:id` | Admin | Soft-delete (`?hard=true` for permanent) |
| PUT | `/:id/stock` | Admin | Update stock for a size/color variant `{ size, color, stock }` |

**Product shape** (key fields): `name, description, category (Clothing/Shoes/Hats/Accessories), subCategory, brand, gender, price, discountPrice, images[{url, altText}], variants[{size, color, stock}], isFeatured, tags[]`.

### Cart — `/api/cart` (all Private)
| Method | Route | Description |
|---|---|---|
| GET | `/` | Get current user's cart (includes `subtotal`, `discountAmount`, `total` virtuals) |
| POST | `/items` | Add item `{ productId, size, color, quantity }` |
| PUT | `/items/:itemId` | Update quantity `{ quantity }` |
| DELETE | `/items/:itemId` | Remove one item |
| DELETE | `/` | Clear entire cart |

### Wishlist — `/api/wishlist` (all Private)
| Method | Route | Description |
|---|---|---|
| GET | `/` | Get wishlist (populated with product details) |
| POST | `/:productId` | Add product to wishlist |
| DELETE | `/:productId` | Remove product from wishlist |

### Coupons — `/api/coupons`
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/apply` | Private | Apply a coupon to own cart `{ code }` |
| DELETE | `/apply` | Private | Remove applied coupon |
| GET | `/` | Admin | List all coupons |
| POST | `/` | Admin | Create coupon |
| GET | `/:id` | Admin | Get one coupon |
| PUT | `/:id` | Admin | Update coupon |
| DELETE | `/:id` | Admin | Delete coupon |

**Coupon shape:** `code, description, discountType (percentage/fixed), discountValue, maxDiscountAmount, minPurchaseAmount, expiryDate, usageLimit, perUserLimit, isActive`.

### Orders — `/api/orders` (all Private)
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/` | User | Checkout: creates order from cart `{ shippingAddress, paymentMethod }` |
| GET | `/my-orders` | User | Own order history |
| GET | `/:id` | User/Admin | Order details (owner or admin only) |
| PUT | `/:id/cancel` | User/Admin | Cancel order (only while Pending/Processing) — restocks items |
| GET | `/` | Admin | All orders. Query: `status, page, limit` |
| PUT | `/:id/status` | Admin | Update status `{ status, note }` — `Pending → Processing → Shipped → Delivered`, or `Cancelled` |

**`paymentMethod`** is one of `MockCard`, `MockUPI`, `CashOnDelivery`. Mock payment logic (`orderController.js`): `MockCard`/`MockUPI` are marked `Paid` immediately with a fake `transactionId`; `CashOnDelivery` stays `Pending` and flips to `Paid` automatically when an admin marks the order `Delivered`. Swap `mockProcessPayment()` for a real gateway call later without touching the rest of the checkout flow.

**Order totals:** `itemsPrice` (cart subtotal) → minus `discountAmount` (from any applied coupon) → plus flat `shippingPrice` (₹79, free above ₹999) → plus `taxPrice` (5%) → `totalPrice`. Adjust constants at the top of `orderController.js`.

### Admin — `/api/admin` (all Admin-only)
| Method | Route | Description |
|---|---|---|
| GET | `/dashboard` | Summary stats: user/product/order counts, revenue, low-stock products |
| GET | `/users` | List all users |
| GET | `/users/:id` | Single user |
| PUT | `/users/:id` | Update role/active status `{ role, isActive }` |
| DELETE | `/users/:id` | Delete a user |

---

## 5. Notes on design decisions

- **Stock tracking is per size/color variant**, not a single product-level number — this matches how apparel actually sells (e.g. "Medium/Black" can be out of stock while "Large/Black" isn't).
- **Cart item prices are locked in when added**, and re-validated for stock at checkout — this avoids a user checking out at a stale price if an admin changes it mid-session.
- **Orders snapshot product name/image/price** at time of purchase, so they display correctly even if the product is later edited or deactivated.
- **Soft-delete for products** (`isActive: false`) keeps historical orders intact instead of leaving dangling references.
- **Coupons support both percentage and fixed discounts**, with optional max-discount cap, minimum purchase requirement, global usage limit, and per-user usage limit.
- **Payment is fully mocked** — see `mockProcessPayment()` in `controllers/orderController.js`. No external gateway keys are needed to run this project.

## 6. Suggested next steps for your React frontend

- Store the JWT in memory or `localStorage` after login/register; attach it as `Authorization: Bearer <token>`.
- Build pages around the routes above: Product listing (with filters from `/api/products` query params) → Product detail → Cart → Checkout → Order history. Add an `/admin` section gated by checking `user.role === 'admin'`.
- Consider React Query or RTK Query for data fetching/caching against this API.
