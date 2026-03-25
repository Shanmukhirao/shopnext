# ShopNest E-Commerce Platform

A full-stack MERN e-commerce platform inspired by [bodegaa.in](https://bodegaa.in) — built as an interview showcase project.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS v4 + custom Shadcn-style components |
| State | Zustand (cart & auth, persisted) |
| Server State | TanStack React Query v5 |
| Routing | React Router v7 |
| Backend | Node.js + Express.js + TypeScript |
| Database | MongoDB + Mongoose |
| Auth | JWT + OTP (mobile-first) |
| HTTP | Axios with interceptors |

## Features

- **Login via OTP** — Mobile number + 6-digit OTP flow (JWT stored in localStorage)
- **Product Listing** — Grid with category/price/sort filters + pagination
- **Product Detail** — Image gallery, quantity picker, reviews, related products
- **Category Pages** — Banner + filtered product grid per category
- **Shopping Cart** — Zustand persisted cart, qty controls, order summary
- **Checkout Flow** — Address form → COD order placement → Success screen
- **Admin Dashboard** — Stats, product CRUD (add/edit/delete), order management
- **Responsive** — Mobile-first design across all pages

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally on port `27017`

### 1. Install dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 2. Environment setup

`server/.env` is pre-configured for local dev. Key variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopnest
JWT_SECRET=shopnest_jwt_secret_key_2026
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

`client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

Creates: 10 categories, 25+ products, 1 admin user (phone: **9999999999**)

### 4. Start Development Servers

```bash
# Terminal 1 — API server
cd server && npm run dev      # http://localhost:5000

# Terminal 2 — React app
cd client && npm run dev      # http://localhost:5173
```

### 5. Admin Access

1. Go to `http://localhost:5173/login`
2. Enter phone: **9999999999**
3. Click "Send OTP" → check the **server terminal** for the OTP code
4. Enter the OTP to login
5. Click your profile icon → "Admin Dashboard"

## Project Structure

```
Maverics/
├── client/                    # React Vite Frontend
│   └── src/
│       ├── App.tsx            # Routes + React Query setup
│       ├── main.tsx
│       ├── components/
│       │   ├── Layout.tsx     # App shell (Navbar + Footer + Outlet)
│       │   ├── Navbar.tsx     # Sticky nav with cart badge + auth menu
│       │   ├── Footer.tsx     # Footer with links and contact info
│       │   ├── ProductCard.tsx# Reusable product grid card
│       │   ├── ProtectedRoute.tsx # Auth + admin guards
│       │   └── ui/            # Button, Card, Input, Badge, Dialog, Skeleton
│       ├── pages/
│       │   ├── HomePage.tsx       # Hero + categories + featured products
│       │   ├── LoginPage.tsx      # Phone number OTP login
│       │   ├── OTPPage.tsx        # 6-box OTP input with countdown
│       │   ├── ProductsPage.tsx   # Listing with filters + pagination
│       │   ├── CategoryPage.tsx   # Category banner + filtered products
│       │   ├── ProductDetailPage.tsx # Gallery + tabs + related products
│       │   ├── CartPage.tsx       # Cart → Address → COD Order
│       │   └── AdminDashboard.tsx # Stats + CRUD products + orders
│       ├── store/
│       │   ├── cartStore.ts   # Zustand cart (localStorage persisted)
│       │   └── authStore.ts   # Zustand auth (JWT + user)
│       ├── services/
│       │   ├── api.ts         # Axios instance + interceptors
│       │   └── index.ts       # authService, productService, etc.
│       └── types/index.ts     # TypeScript interfaces
│
└── server/                    # Express API
    └── src/
        ├── index.ts           # Express app entry
        ├── models/            # Mongoose schemas (User, Product, Category, Order)
        ├── controllers/       # Business logic
        ├── routes/            # Express routers
        ├── middleware/        # auth.middleware, error.middleware
        └── utils/             # db.ts, helpers.ts, seed.ts
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/send-otp` | — | Send OTP to phone |
| POST | `/api/auth/verify-otp` | — | Verify OTP, get JWT |
| GET | `/api/auth/me` | JWT | Get current user |
| GET | `/api/products` | — | List products (filter/sort/page) |
| GET | `/api/products/:id` | — | Get single product |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Soft-delete product |
| GET | `/api/products/admin/stats` | Admin | Dashboard stats |
| GET | `/api/categories` | — | All categories |
| GET | `/api/categories/:slug` | — | Category by slug |
| POST | `/api/orders` | JWT | Place order |
| GET | `/api/orders/my-orders` | JWT | User's orders |
| GET | `/api/orders` | Admin | All orders |
| PUT | `/api/orders/:id/status` | Admin | Update order status |

## Interview Highlights

1. **TypeScript end-to-end** — strict mode, proper interfaces throughout
2. **JWT + OTP Auth** — mobile-first phone login flow
3. **React Query + Zustand** — separation of server state vs client state
4. **Layered backend** — controllers / routes / models / middleware
5. **MongoDB indexing** — text index on products, compound indexes on slug/category
6. **Responsive design** — mobile-first with Tailwind utility classes
7. **Admin CRUD** — protected routes with role-based access control
8. **Cart persistence** — Zustand `persist` middleware → localStorage
