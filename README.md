# Tachys Full-Stack Storefront

This project has been converted from a static frontend into a connected full-stack app.

- Frontend: React + Vite
- Backend: Express
- Database: Supabase
- Dev mode: one `npm run dev` command serves both pages and `/api/*`

## What Is Included

- Product catalog, product detail, and search all use backend APIs
- Cart state is real frontend state instead of placeholder UI
- Checkout submits orders to the backend
- The backend validates SKU and inventory before writing to Supabase
- If Supabase is not configured yet, the app falls back to local in-memory seed data

## Important Files

- [src/StorefrontApp.tsx](/E:/ZiXin%20Web/src/StorefrontApp.tsx): new frontend app entry
- [server/index.ts](/E:/ZiXin%20Web/server/index.ts): unified Express + Vite server
- [server/store.ts](/E:/ZiXin%20Web/server/store.ts): Supabase and fallback repository layer
- [shared/store.ts](/E:/ZiXin%20Web/shared/store.ts): shared frontend/backend types and seed catalog
- [supabase/schema.sql](/E:/ZiXin%20Web/supabase/schema.sql): Supabase schema and seed data

## Local Setup

1. Install dependencies

```bash
npm install
```

2. Create a local env file from [.env.example](/E:/ZiXin%20Web/.env.example)

```bash
cp .env.example .env
```

On Windows PowerShell, create `.env` manually if needed.

3. In Supabase, create a project and run [supabase/schema.sql](/E:/ZiXin%20Web/supabase/schema.sql) in the SQL Editor

4. Fill `.env` with:

```bash
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ALLOW_ORDER_WRITE=false
MAX_ORDER_TOTAL_USD=300
```

5. Start the app

```bash
npm run dev
```

Then open:

- App: `http://localhost:3000`
- Health endpoint: `http://localhost:3000/api/health`

## Main API Routes

- `GET /api/catalog`
- `GET /api/products`
- `GET /api/products/:slug`
- `GET /api/search?q=keyword`
- `POST /api/orders`

## Order Persistence

Orders write to these tables:

- `products`
- `product_variants`
- `orders`
- `order_items`

`POST /api/orders` looks up live variant pricing and inventory from the backend before creating the order and order items.

## Fallback Mode

If `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY` is missing:

- product reads come from local fallback data
- checkout still works, but writes to in-memory fallback state instead of Supabase

This makes it possible to test the full frontend/backend flow before connecting real Supabase credentials.

## Safety Defaults (Important)

- `ALLOW_ORDER_WRITE=false` by default, so checkout cannot write real orders until you explicitly enable it.
- `MAX_ORDER_TOTAL_USD=300` blocks unexpectedly large order totals.
- `.env` is ignored by git (`.gitignore`), so local secrets are not committed by default.

When you are ready for real writes, set:

```bash
ALLOW_ORDER_WRITE=true
```
