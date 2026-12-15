# VELORA Deployment Guide

This guide deploys VELORA with:

- React frontend: Render Static Site
- Express backend: Render Web Service
- MongoDB: MongoDB Atlas free cluster

## 1. Prepare MongoDB Atlas

1. Create a free MongoDB Atlas cluster.
2. Create a database user.
3. In **Network Access**, allow `0.0.0.0/0` only when Render IP restrictions cannot be used. A paid static-IP setup is preferable for production.
4. Copy the connection string.
5. Replace `<username>`, `<password>` and database name as needed.

Example format:

```text
mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/velora
```

Do not put the Atlas password in source files or GitHub.

## 2. Push the project to Git

The project root is:

```text
/Users/azadaboobackar/velora
```

On a hosted repository, the repository root must contain:

```text
client/
server/
docs/
README.md
DEPLOYMENT_GUIDE.md
PROJECT_GUIDE.md
.gitignore
```

Suggested commands:

```bash
cd /Users/azadaboobackar/velora
git init
git add .
git commit -m "Prepare VELORA for deployment"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```

The root `.gitignore` excludes `.env`, `node_modules` and `client/dist`.

## 3. Deploy the Express backend

In Render:

1. Choose **New → Web Service**.
2. Connect the GitHub repository.
3. Use these settings:

| Setting           | Value         |
| ----------------- | ------------- |
| Root Directory    | `server`      |
| Runtime           | Node          |
| Build Command     | `npm install` |
| Start Command     | `npm start`   |
| Health Check Path | `/api/health` |

The backend start command runs:

```bash
node server.js
```

Configure these environment variables in Render:

| Variable      | Example or purpose                                                            |
| ------------- | ----------------------------------------------------------------------------- |
| `NODE_ENV`    | `production`                                                                  |
| `PORT`        | Leave unset unless required; Render provides it                               |
| `MONGODB_URI` | MongoDB Atlas connection string                                               |
| `JWT_SECRET`  | A strong random secret                                                        |
| `CLIENT_URL`  | Exact deployed frontend URL, for example `https://velora-client.onrender.com` |

Generate a strong secret with a local command such as:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

After deployment, verify:

```text
https://<your-backend>.onrender.com/api/health
```

The expected JSON response is:

```json
{ "status": "ok" }
```

## 4. Seed Atlas data

The seed script clears the product collection and creates the development administrator.

Do not expose or reuse a seed password outside development. For local seeding:

```bash
cd /Users/azadaboobackar/velora/server
npm run seed
```

The seed script requires `MONGODB_URI` and may use `ADMIN_EMAIL` and `ADMIN_PASSWORD` if they are configured.

Atlas seeding can be run by a trusted local machine with the Atlas URI in `server/.env`, or through a one-time Render shell if available. Do not commit credentials.

## 5. Deploy the React frontend

In Render:

1. Choose **New → Static Site**.
2. Connect the same GitHub repository.
3. Use these settings:

| Setting           | Value                          |
| ----------------- | ------------------------------ |
| Root Directory    | `client`                       |
| Build Command     | `npm install && npm run build` |
| Publish Directory | `dist`                         |

Add this environment variable:

| Variable       | Value                                     |
| -------------- | ----------------------------------------- |
| `VITE_API_URL` | `https://<your-backend>.onrender.com/api` |

Vite reads `VITE_API_URL` at build time. Rebuild the frontend after changing it.

The frontend API service is:

```text
client/src/services/api.js
```

## 6. Configure SPA routing

React Router requires a rewrite from all frontend paths to `index.html`.

In the Render Static Site **Redirects/Rewrites** settings, add:

| Source | Destination   | Action  |
| ------ | ------------- | ------- |
| `/*`   | `/index.html` | Rewrite |

The status code should be `200`.

This allows routes such as `/products`, `/checkout`, `/admin/login` and `/admin/products` to refresh without returning a hosting 404.

## 7. Authentication for separate domains

VELORA stores its JWT in an HTTP-only cookie.

The backend cookie configuration uses:

- `Secure` in production
- `SameSite=None` in production
- `SameSite=Lax` in local development
- Credentials enabled in CORS

Set the backend `CLIENT_URL` exactly to the deployed frontend origin, without a trailing slash.

Do not use `*` for CORS because credentialed cookies require an exact allowed origin.

The frontend Axios instance already uses:

```text
withCredentials: true
```

## 8. Local verification

Start MongoDB:

```bash
mongod --dbpath /tmp/velora-mongo --bind_ip 127.0.0.1
```

Terminal 1:

```bash
cd /Users/azadaboobackar/velora/server
npm install
npm run dev
```

Terminal 2:

```bash
cd /Users/azadaboobackar/velora/client
npm install
npm run dev
```

## 9. Post-deployment verification

Check all of these:

1. Backend health endpoint returns `{"status":"ok"}`.
2. `/api/products` returns expected products.
3. Customer registration creates a user.
4. Login sets an HTTP-only cookie.
5. `/api/auth/me` works after refresh.
6. Admin login redirects to `/admin`.
7. Product CRUD works only for an administrator.
8. Checkout creates a real order.
9. Customer order history loads only the signed-in customer's orders.
10. Direct refresh works on React routes.

## 10. Deployment checklist

- MongoDB Atlas database user and network access configured
- `MONGODB_URI` set on Render
- `JWT_SECRET` set to a strong random value
- `NODE_ENV=production`
- `CLIENT_URL` set to the exact frontend URL
- `VITE_API_URL` set to the exact backend `/api` URL
- Frontend and backend deployed from the same repository
- SPA rewrite configured
- Health endpoint verified
- Administrator account created securely
