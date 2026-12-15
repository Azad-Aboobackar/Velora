# VELORA

VELORA is a full-stack MERN fashion commerce application built with React 19, Vite, Express, MongoDB and Mongoose.

## Local setup

Backend:

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Frontend:

```bash
cd client
npm install
npm run dev
```

## Routes

- `/` — Storefront
- `/products` — Shop catalogue
- `/products?category=Men` — Men collection
- `/products?category=Women` — Women collection
- `/cart` — Shopping bag
- `/checkout` — Checkout
- `/orders` — Customer orders
- `/login` — Customer login
- `/register` — Customer registration
- `/admin/login` — Administrator login
- `/admin` — Administrator dashboard
- `/admin/products` — Product management
- `/admin/orders` — Order management

## Environment

Backend variables are documented in `server/.env.example`. The frontend variable is documented in `client/.env.example`.

## Testing

```bash
cd client
npm test
npm run build

cd ../server
npm test
```

## Documentation

- `DEPLOYMENT_GUIDE.md`
- `PROJECT_GUIDE.md`
- `docs/ARCHITECTURE.md`
- `docs/REACT_HOOKS_GUIDE.md`
- `docs/INTERVIEW_QUESTIONS.md`

Never commit real environment files or production secrets.
