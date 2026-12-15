# React Hooks Guide

## Implemented hooks

### `useState`

- Purpose: store local UI or form state.
- Files: `Login.jsx`, `Register.jsx`, `AdminLogin.jsx`, `ProductDetails.jsx`, `Products.jsx`, `AdminProducts.jsx`, `AdminOrders.jsx`.
- VELORA example: product quantity, selected image, login form, add/edit product modal and order loading state.
- Alternative: `useReducer` for a state object with many related actions.
- Interview question: Why is `useState` useful for product quantity?
- Answer: It gives the quantity a separate state value that React re-renders when it changes. The increment and decrement handlers update the value immutably.

### `useEffect`

- Purpose: synchronize React with browser or server operations.
- Files: `AuthContext.jsx`, `useProducts.js`, `useOnlineStatus.js`, `MyOrders.jsx`, `AdminOrders.jsx` and product detail fetching.
- VELORA example: restoring authentication on application load and canceling stale product-detail requests with `AbortController`.
- Cleanup: listener removal and request cancellation prevent updates after components unmount.
- Alternative: data-fetching libraries, event handlers or server components, depending on the application architecture.

### `useContext`

- Purpose: share application-wide state without prop drilling.
- Files: `AuthContext.jsx`, `CartContext.jsx`, `ThemeContext.jsx` and custom hooks.
- VELORA example: authentication, cart and theme contexts.
- Note: the ThemeContext remains in source as an architecture hook, but the finished UI intentionally uses a single premium light design and does not expose a dark/light toggle.

### `useReducer`

- Purpose: manage cart state through named actions.
- File: `reducers/cartReducer.js`.
- Actions: `ADD_ITEM`, `REMOVE_ITEM`, `INCREMENT_QUANTITY`, `DECREMENT_QUANTITY`, `SYNC_STOCK`, `CLEAR_CART`.
- The reducer is pure; it creates a new state object instead of mutating existing state.
- Alternative: several `useState` values, which would make quantity, remove and stock operations harder to keep consistent.

### `useMemo`

- Purpose: cache meaningful derived values.
- File: `CartContext.jsx`.
- VELORA example: cart subtotal and final total.
- It is not used for trivial rendering values.

### `useRef`

- Purpose: access or remember values without a re-render.
- File: `Products.jsx`.
- VELORA example: focusing the catalogue search input from the mobile search control.
- Alternative: `useState` is appropriate when the value must trigger rendering.

### `useId`

- Purpose: generate stable, unique IDs for accessible form controls.
- Files: login, registration, checkout and admin login.
- It is never used as a list key.

### `useDeferredValue`

- Purpose: defer updates to less urgent derived search text.
- File: `Products.jsx`.
- VELORA example: the deferred search value is then passed through `useDebounce` before product fetching.

### `useTransition`

- Purpose: mark URL/filter state changes as non-urgent updates.
- File: `Products.jsx`.
- VELORA example: category, sort and page changes keep the interface responsive while React applies updated search parameters.

### `useActionState`

- Purpose: track asynchronous form action state and pending status.
- File: `Checkout.jsx`.
- VELORA example: the checkout form submits the order action and exposes the pending state through the submit button.
- React 19 supports this hook; older React versions would use `useState` plus async submit handling.

### `React.memo`

- Purpose: prevent a reusable product card from re-rendering when its props are unchanged.
- File: `components/products/ProductCard.jsx`.
- It is useful when the same product component is rendered repeatedly from the catalogue.

## Custom hooks

- `useAuth`: exposes authentication state and actions.
- `useCart`: exposes reducer state and cart operations.
- `useProducts`: fetches, cancels and exposes product request state.
- `useDebounce`: delays search requests after typing.
- `useOnlineStatus`: observes browser connectivity events.
- `useTheme`: exposes shared theme context access even though the finished UI uses one visual theme.

## Comparison guide

- `useState` vs `useReducer`: useState for one independent value; useReducer for several related state transitions.
- `useEffect` vs `useMemo`: effects perform synchronization or side effects; useMemo caches derived values.
- `useMemo` vs `useCallback`: useMemo caches a value; useCallback caches a function.
- `useRef` vs `useState`: refs do not render on update; state updates render.
- `useTransition` vs `useDeferredValue`: transitions mark urgent and non-urgent work; deferred values delay the update to one value.
- Context vs prop drilling: Context centralizes widely shared state; prop drilling is explicit but becomes repetitive.
- Custom hooks vs components: hooks reuse behavior and state logic; components reuse visual structure.

## Practical learning exercises

1. Add a maximum quantity warning to the product detail quantity control.
2. Change `useDebounce` to also expose a loading indicator while waiting.
3. Add a custom `useOrderStatus` hook to centralize status labels and allowed transitions.
