# VELORA Beginner Project Guide

VELORA is a full-stack e-commerce application. The React browser application communicates with an Express API, and MongoDB stores users, products and orders.

## Folder structure

```text
velora/
  client/                 React 19 frontend
    src/
      components/         Reusable customer and admin UI
      context/            Authentication, cart and theme contexts
      hooks/              Reusable React hooks
      pages/              Route-level pages
      reducers/           Cart reducer
      routes/             Protected route component
      services/           Axios API configuration and API calls
      index.css           Global design system
  server/                 Express backend
    config/               MongoDB connection
    controllers/          Not currently the primary route logic location
    middleware/           Authentication, authorization and errors
    models/               Mongoose User, Product and Order models
    routes/               API route definitions
    scripts/              Database seed script
    tests/                Backend tests
    validators/           Zod request validation
  docs/                   Architecture and interview documentation
```

## Frontend technologies

- React 19
- Vite
- JavaScript ES6+
- Tailwind CSS
- React Router
- Axios
- Lucide icons
- Sonner notifications
- Vitest and React Testing Library

## Backend technologies

- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Tokens
- HTTP-only cookies
- cookie-parser
- CORS
- Helmet
- Zod
- express-rate-limit
- Supertest and Vitest

## How React communicates with Express

The Axios instance in `client/src/services/api.js` sends requests to:

```text
VITE_API_URL or http://localhost:5001/api
```

Every request is sent to an Express route such as:

```text
GET  /api/products
POST /api/auth/login
POST /api/orders
```

Examples:

- Product pages call `GET /api/products`.
- Login calls `POST /api/auth/login`.
- Checkout calls `POST /api/orders`.
- Admin product operations call `/api/products` with admin middleware.

Axios is configured with `withCredentials: true`, allowing the browser to send and receive the HTTP-only cookie.

## Authentication flow

1. The user registers or logs in.
2. Express verifies input and the password.
3. A JWT is placed in an HTTP-only cookie.
4. React calls `/api/auth/me` when the app loads.
5. `AuthContext` keeps the current user available to components.
6. `ProtectedRoute` blocks customer-only pages when signed out.
7. Admin routes additionally require `user.role === 'admin'` and backend `adminOnly` middleware.

## Major React concepts

### Context

- `AuthContext`: current user and login/register/logout actions
- `CartContext`: shopping bag state and totals
- `ThemeContext`: theme context exists, but the finished UI uses one consistent premium light theme

### Reducer

`cartReducer.js` handles cart actions:

- `ADD_ITEM`
- `REMOVE_ITEM`
- `INCREMENT_QUANTITY`
- `DECREMENT_QUANTITY`
- `SYNC_STOCK`
- `CLEAR_CART`

The reducer never mutates existing state; it returns a new state object.

### Custom hooks

- `useAuth`: access authentication
- `useCart`: access cart operations
- `useProducts`: fetch products
- `useDebounce`: delay search requests
- `useOnlineStatus`: observe browser connectivity
- `useTheme`: access theme context

### Other hooks

- `useState` manages form and UI state.
- `useEffect` restores sessions and fetches data.
- `useMemo` calculates cart totals.
- `useRef` focuses the catalogue search input.
- `useId` creates form field IDs.
- `useDeferredValue` and `useTransition` improve catalogue updates.
- `useActionState` manages checkout submission state.
- `React.memo` avoids unnecessary product-card rerenders.

## MongoDB data

### User

Stores name, email, hashed password and role.

```text
Customer or administrator
```

The password hash is not normally selected or returned by API queries.

### Product

Stores name, description, regular price, discount price, category, primary image, gallery images, stock and featured status.

### Order

Stores:

- The user reference
- Purchased item snapshots
- Shipping address
- Subtotal
- Shipping charge
- Final total
- Payment method
- Order status

## Checkout flow

1. Customer adds products to the cart.
2. Customer visits checkout.
3. React submits delivery fields and product IDs/quantities.
4. Express validates the request with Zod.
5. Express reloads products from MongoDB.
6. Server verifies stock and calculates prices.
7. Server decrements stock and creates an order.
8. React clears the cart and opens the confirmation route.

Frontend prices are never trusted as final payment amounts.

## Cart quantity handling

The cart:

- Prevents quantities from exceeding product stock.
- Merges multiple additions to the same product.
- Synchronizes persisted quantities against current database stock.
- Removes unavailable products when a stale cart item no longer exists.

## Order statuses

- Pending
- Confirmed
- Shipped
- Delivered
- Cancelled

Allowed admin transitions:

- Pending → Confirmed or Cancelled
- Confirmed → Shipped or Cancelled
- Shipped → Delivered
- Delivered and Cancelled cannot move backward or change

Customers can cancel Pending or Confirmed orders. Cancellation restores the item stock.

## Admin flow

An administrator:

1. Opens `/admin/login`.
2. Signs in with administrator credentials.
3. Opens the protected dashboard.
4. Creates, edits or deletes products.
5. Updates inventory and stock.
6. Views all orders.
7. Moves valid order statuses forward.

## Security boundaries

- The React route guard improves navigation but is not authorization.
- Express `protect` verifies the JWT cookie.
- Express `adminOnly` verifies role from MongoDB.
- Customer order ownership is checked against the logged-in user.
- Helmet adds HTTP security headers.
- CORS limits browser API origins.
- Auth routes use rate limiting.

## Local commands

Backend:

```bash
cd /Users/azadaboobackar/velora/server
npm install
npm run dev
```

Frontend:

```bash
cd /Users/azadaboobackar/velora/client
npm install
npm run dev
```

Health endpoint:

```text
http://localhost:5001/api/health
```

## Environment variables

Backend:

- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_URL`
- `NODE_ENV`

Frontend:

- `VITE_API_URL`

Do not commit real environment files or secrets.
