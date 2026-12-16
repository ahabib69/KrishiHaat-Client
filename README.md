# KrishiHaat Client

Next.js (App Router) frontend for **KrishiHaat**, a farm-to-home harvest pre-order platform.

> Assignment ID: Assignment-10_CAT_0008. The complete README (features, screenshots, credentials, deployment) is written in Phase 8.

## Tech

Next.js 16 (App Router, TypeScript), Tailwind CSS 4, DaisyUI 5, Motion, Sonner, Lucide React, BetterAuth client, React Hook Form.

## Run locally

```bash
npm install
cp .env.example .env.local   # then set SERVER_URL if the API is not on localhost:5000
npm run dev                  # http://localhost:3000
```

Other commands: `npm run build`, `npm start`, `npm run lint`.

## How the client talks to the API

`next.config.ts` rewrites every `/api/*` request to the Express server (`SERVER_URL`).
Browser code therefore always calls relative URLs such as `/api/batches`.

`SERVER_URL` is read when the app is built, so it must be set in the hosting dashboard before `npm run build`.

## Authentication

- `/register` and `/login` use the BetterAuth client (`src/lib/auth-client.ts`). The session lives in an
  HttpOnly cookie, so a page reload keeps the user logged in.
- `src/proxy.ts` sends visitors without a session cookie from `/dashboard/*` to `/login?redirect=...`.
- `src/lib/api.ts` (`apiFetch`) asks the server for a short-lived JWT and sends it as
  `Authorization: Bearer <token>`. The token is kept in memory only, never in localStorage.
- Each dashboard page is wrapped in `RoleGuard`, which sends a wrong-role visitor to their own dashboard.
  This is only for a good user experience. The real permission check is always done by the server.

## Payment result pages

After paying on the SSLCommerz page the buyer comes back to `/payment/success`, `/payment/fail` or `/payment/cancel`
with `?tranId=...` in the address.

- All three pages render the same component, `src/components/payment/PaymentResult.tsx`.
- It loads the order with `GET /api/orders/my/:tranId` and chooses the message from the saved order
  (`paymentStatus` and `status`). The address is never trusted: opening `/payment/success?tranId=...`
  for an unpaid order shows "Payment not confirmed yet", not a success.
- An order that was paid but could not get stock shows "Payment received, but the order could not be confirmed"
  and the `Refund pending` badge.
- A visitor whose login ended is asked to log in and comes back to the same page afterwards.
- The server only returns the buyer's own orders, so somebody else's `tranId` shows "We could not find this order".
