# VELORA Interview Questions

## React

1. **What is JSX?** JSX describes React elements using JavaScript syntax. VELORA uses it throughout the component pages.
2. **Why use props?** Props pass read-only parent data to children. Product cards receive a product and an add-to-cart callback.
3. **Why use keys?** Keys help React match dynamic list items. VELORA uses MongoDB `_id` values.
4. **What is state lifting?** Shared state moves to a common parent. Cart state is lifted into `CartProvider`.
5. **What is `useState` used for?** Local form, quantity, selected image and modal state.
6. **What is `useEffect` used for?** Session restoration, API loading and cleanup.
7. **What is `useContext` used for?** Sharing authentication and cart state without prop drilling.
8. **What is `useReducer` used for?** Pure cart transitions through named actions.
9. **What is `useMemo` used for?** Caching cart subtotal and total calculations.
10. **What is `useRef` used for?** Search input focus and values that do not trigger rendering.
11. **What is `useId` used for?** Stable accessible form IDs.
12. **What is `useDeferredValue` used for?** Deferring search text updates before debouncing and fetching.
13. **What is `useTransition` used for?** Marking category and sort updates as non-urgent.
14. **What is `useActionState` used for?** Checkout submission pending state in React 19.
15. **How is `React.memo` used?** It memoizes reusable product cards.

## JavaScript

16. **What is destructuring?** It extracts values from arrays or objects.
17. **What does spread syntax do?** It creates copies and immutably overrides object or array values.
18. **Why use async/await?** It makes API request sequences readable.
19. **Why use optional chaining?** It safely reads fields that may not exist.

## Node.js and Express

20. **What is middleware?** A request pipeline function used for cookies, CORS, security, authentication and errors.
21. **What is CORS?** A browser policy controlling cross-origin requests.
22. **How does centralized error handling work?** Routes forward errors to a final middleware that produces JSON responses.
23. **Why use Zod?** It validates registration and checkout request structure.

## MongoDB

24. **How are users and orders related?** `Order.user` references `User`.
25. **Why store order item snapshots?** Historical orders remain understandable after product changes or deletion.
26. **How does stock decrement work?** Checkout reloads products and uses conditional stock updates.
27. **Why validate stock on the server?** Browser state can be stale or modified.
28. **Why add database indexes?** Text, category and featured indexes support catalogue queries.

## Authentication

29. **What is the difference between authentication and authorization?** Authentication identifies a user; authorization decides what they can do.
30. **Why use HTTP-only cookies?** JavaScript cannot read the JWT, reducing client-script exposure.
31. **How are passwords protected?** bcrypt hashes passwords before Mongoose saves them.
32. **How are admin routes protected?** The frontend route guard improves UX and Express verifies the cookie and role.

## E-commerce

33. **Why calculate prices on the server?** Submitted frontend prices can be modified.
34. **How is overselling prevented?** Server stock is reloaded and decremented only when sufficient stock exists.
35. **How is shipping calculated?** It is free at ₹999 or above and ₹99 otherwise.
36. **How can customers cancel orders?** Pending or Confirmed orders can be cancelled, restoring stock.
37. **How are admin status changes restricted?** Pending, Confirmed and Shipped have valid forward or cancellation options; terminal statuses are locked.
38. **How does cart synchronization work?** The cart reloads products and clamps or removes quantities based on current stock.
39. **How do four-image products work?** `image` is primary and `images` supplies thumbnails for the detail gallery.
40. **How is stale product cart data handled?** Missing products are removed and available quantities are limited to current stock.

## VELORA flow

41. **Explain a complete purchase.** Browse → open product → add to bag → update quantity → login → checkout → server validates stock and prices → stock decrements → order is created → bag clears → confirmation appears.
42. **Why separate customer and admin login pages?** It provides a focused workflow and prevents the customer navbar from appearing in administration.
43. **How does admin logout work?** The shared auth logout action clears the session and redirects to `/admin/login`.
44. **How would you scale VELORA?** Add caching, image object storage, background jobs, database replicas and checkout idempotency.
