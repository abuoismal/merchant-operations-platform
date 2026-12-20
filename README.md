# Merchant Operations Platform — منصة عمليات المتجر

Arabic-first (RTL) merchant operations dashboard built with React, TypeScript
and Tailwind CSS. Phase 1 is a front-end proof: a typed mock data layer that
simulates a real API, so the UI can be built and tested before any backend
exists.

## Stack

- Vite + React 19 + TypeScript (strict)
- React Router (`react-router`)
- Tailwind CSS v4 (`@tailwindcss/vite`)

## Run locally

Requires Node.js 20+.

```bash
git clone https://github.com/abuoismal/merchant-operations-platform.git
cd merchant-operations-platform
npm ci
npm run dev
```

Open http://localhost:5173 — the overview page loads seeded store data
through the mock API.

Other scripts:

```bash
npm run build   # type-check + production build
npm run lint    # ESLint
npm run preview # preview the production build
```

## What exists today (Phase 1, in progress)

- Typed domain model (`src/types/order.ts`): orders, order items, products,
  and an `OrderStatus` union with Arabic labels.
- Seeded Saudi store data (`src/data/seed.ts`): 24 orders and 12 products
  priced in SAR, including low-stock items.
- Mock API service (`src/services/ordersApi.ts`): async `fetchOrders`,
  `fetchProducts`, and `updateOrderStatus` with simulated latency, injectable
  failure for error-state testing, and order-status overrides persisted in
  `localStorage`.
- `useOrders` hook exposing data, loading, and error state plus reload and
  status-change actions.
- Overview page with loading / error / empty / data states, order and product
  counts, and low-stock alerts.
- Routing shell: `/` overview, `/orders/:id` placeholder, catch-all 404.

Not yet built: sales KPIs, orders table with search/filter/sort, order
details with status updates, automated tests, and deployment. There is no
backend, login, database, or payments in this phase.

## Roadmap

1. **Phase 1 — React proof (current):** overview KPIs, orders table, order
   details + status updates, tests, live deployment.
2. **Phase 2 — Full stack:** Next.js, authentication with Owner/Staff roles,
   PostgreSQL, orders/products/customers management, seeded demo account.
3. **Phase 3 — Hardening:** broader tests, CI, audit log, CSV import/export,
   Arabic RTL + English.
