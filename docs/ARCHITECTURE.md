# VELORA Architecture

## System overview

VELORA separates the customer storefront, authentication screens and administrator workspace. React communicates with Express through Axios, while Mongoose persists users, products and orders in MongoDB.

```mermaid
flowchart LR
  Customer[Customer Browser] --> React[React Frontend]
  Admin[Admin Browser] --> AdminLogin[Admin Login]
  React --> Axios[Axios API Service]
  AdminLogin --> Axios
  Axios --> Express[Express API]
  Express --> Auth[JWT Cookie Authentication]
  Express --> Mongo[(MongoDB)]
```

## Frontend architecture

- React 19 and Vite provide the SPA.
- React Router separates public, customer and administrator routes.
- Tailwind CSS and custom CSS provide the storefront design.
- `Layout` wraps only customer-facing storefront pages.
- Login and registration use standalone layouts.
- `AdminLogin` and `AdminShell` provide a separate administrator experience.
- Lazy loading is used for checkout, orders and admin pages.

## Authentication

1. The user submits credentials.
2. Express validates and finds the user.
3. bcrypt verifies the hashed password.
4. A JWT is stored in an HTTP-only cookie.
5. `GET /api/auth/me` restores the session.
6. `ProtectedRoute` protects customer routes.
7. Administrator routes verify the MongoDB role and use `adminOnly` middleware.

## React state

- `AuthContext` stores the current user.
- `CartContext` stores cart items and totals.
- `cartReducer` handles add, remove, increment, decrement, stock synchronization and clear actions.
- Cart data is persisted in local storage and clamped to current database stock.

## Catalogue

- Shop supports search, category filtering, sorting and pagination.
- Men and Women routes use fixed category queries.
- Product records support a primary image and up to four gallery image URLs.
- Product detail pages allow thumbnail selection.

## Checkout

1. The customer submits cart products and delivery data.
2. Zod validates the request.
3. Express reloads products from MongoDB.
4. Stock and product availability are checked.
5. Prices and totals are calculated on the server.
6. Stock is decremented with conditional updates.
7. The order snapshot is stored.
8. The client clears the cart and opens order confirmation.

## Order lifecycle

- Pending → Confirmed or Cancelled
- Confirmed → Shipped or Cancelled
- Shipped → Delivered
- Delivered and Cancelled are terminal statuses

Customers can cancel Pending or Confirmed orders. Cancellation restores stock.

## MongoDB relationships

- `User` owns zero or more orders.
- `Order.user` references `User`.
- `Order.items[].product` references `Product`.
- Orders retain item names, images and prices as snapshots.
- Product stock is stored independently.

## Security

- HTTP-only JWT cookies
- bcrypt password hashing
- Explicit CORS with the configured frontend origin
- Helmet security headers
- Authentication rate limiting
- Centralized Express error handling
- Server-side stock and price validation
- Frontend route guards plus backend authorization
