# KrishiHaat Client

The website of **KrishiHaat**, a farm-to-home harvest pre-order platform for Bangladesh. Families reserve a share of a
harvest in kilograms before it is cut, pay in BDT, and the farmer group sends it after the harvest.

This repository holds only the Next.js frontend. The Express API, the database and every secret live in the separate
KrishiHaat server repository, which has its own README.

> Assignment ID: `Assignment-10_CAT_0008`

## Contents

1. [What exists today and what is verified](#1-what-exists-today-and-what-is-verified)
2. [Tech stack and architecture](#2-tech-stack-and-architecture)
3. [Requirements and installation](#3-requirements-and-installation)
4. [Environment variables and the API proxy](#4-environment-variables-and-the-api-proxy)
5. [Commands](#5-commands)
6. [Pages and routes](#6-pages-and-routes)
7. [Authentication and protected routes](#7-authentication-and-protected-routes)
8. [API communication and JWT handling](#8-api-communication-and-jwt-handling)
9. [Payment result pages](#9-payment-result-pages)
10. [Harvest Assistant and chat history](#10-harvest-assistant-and-chat-history)
11. [UI libraries, styling and components](#11-ui-libraries-styling-and-components)
12. [Responsive design](#12-responsive-design)
13. [Lint, typecheck and production build](#13-lint-typecheck-and-production-build)
14. [Troubleshooting](#14-troubleshooting)
15. [Deployment](#15-deployment)
16. [Security notes](#16-security-notes)

---

## 1. What exists today and what is verified

The project is built in phases. This README describes the client as it is now, after Phase 5.

**Built**

- Design system: two DaisyUI themes, fonts, toasts, status badges, logo.
- Registration and login with email and password, plus the "Continue with Google" button.
- Protected dashboards for the three roles (buyer, operator, admin). Each one currently shows the account overview.
- The three payment result pages.
- The Harvest Assistant chat page.

**Not built yet**

- The real home page. `/` is still the foundation page that shows the design system and the API status.
- Public pages for browsing batches and crops, and the order form (Phase 6).
- Buyer order list, operator batch tools, admin tools and charts (Phases 6 and 7).
- A theme switch. The dark theme is defined but nothing turns it on yet.
- Screenshots and a live link. The site is not deployed.

**Verified, and how**

These checks were HTTP requests against the running dev server and the real API. The pages have not been clicked
through by an automated browser test.

| Part | How it was checked | With the real external service? |
| --- | --- | --- |
| Pages | Every route in [section 6](#6-pages-and-routes) answers on the running dev server. `npm run build` prerenders all of them. | not applicable |
| API proxy | `GET /api/health` on the client's address returns the Express health answer | not applicable |
| Route protection | `/dashboard/*` without a session cookie answers `307` to `/login?redirect=...`; with a session cookie it answers `200` | not applicable |
| Email and password login | Sign-in through the proxy, then `GET /api/users/token` and `GET /api/users/me` with the token | yes, against the real API and a local MongoDB |
| Google login | Only the "not available" path: without Google credentials the server answers `404 Provider not found`, which the button turns into a toast | **No.** The Google flow has never been run |
| Payment result pages | The three pages answer with and without a `tranId`. For an unknown `tranId` the API answers `404`, which the page turns into its "not found" message | **No.** No real SSLCommerz sandbox payment has been made, so no real gateway redirect has ever landed on these pages |
| Harvest Assistant | Without a Gemini key the API answers `503`, which the page turns into its "not available" notice | **No.** No real Gemini answer has been received yet |
| Layout on real screen sizes | Described in [section 12](#12-responsive-design) from the code | **Not measured.** There are no screenshots yet |

There is no automated test runner in the client. The checks are ESLint, the TypeScript compiler and the production
build ([section 13](#13-lint-typecheck-and-production-build)). The server has its own test suite.

---

## 2. Tech stack and architecture

| Area | Package |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, DaisyUI 5 |
| Animation | Motion (`motion/react`) |
| Notifications | Sonner |
| Icons | Lucide React |
| Authentication | BetterAuth client (`better-auth/react`) |
| Forms | React Hook Form |
| Linting | ESLint 10 with `eslint-config-next` (core web vitals + TypeScript rules) |

Recharts is planned for the admin charts and is not installed yet.

### How the pieces fit

```
Browser
  │  pages and components (this repository)
  │
  │  every data request goes to a relative URL:  /api/...
  ▼
Next.js server
  │  src/proxy.ts        first check for /dashboard/* (is there a session cookie?)
  │  next.config.ts      rewrites /api/:path*  →  SERVER_URL/api/:path*
  ▼
Express API (separate repository)  →  MongoDB, SSLCommerz, Gemini
```

The client has no API routes of its own and no database access. It never talks to SSLCommerz or Google Gemini
directly. Everything goes through the Express API.

### Next.js settings (`next.config.ts`)

- `cacheComponents: true` and `partialPrefetching: true`. Pages are prerendered as static shells. Components that read
  the URL (`useSearchParams`) sit inside a `<Suspense>` boundary, which is why the login form and the payment result
  are wrapped in one.
- `rewrites()` sends `/api/*` to the Express server ([section 4](#4-environment-variables-and-the-api-proxy)).
- `turbopack.rules` loads CSS through `@tailwindcss/turbopack`. There is no PostCSS config file.
- `allowedDevOrigins` comes from `ALLOWED_DEV_ORIGINS`.

Next.js 16 calls its middleware file `proxy`. The file is `src/proxy.ts` and exports a function named `proxy`.

### Folder structure

```
client/
├── next.config.ts          API rewrite, Tailwind loader, Next.js settings
├── eslint.config.mjs
├── tsconfig.json           "@/..." points to "src/..."
├── .env.example
├── public/                 empty for now
└── src/
    ├── proxy.ts            session-cookie check for /dashboard/*
    ├── app/
    │   ├── layout.tsx      root layout: fonts, theme, <Toaster />
    │   ├── globals.css     Tailwind, DaisyUI themes, shared utilities
    │   ├── page.tsx        foundation page (the real home page comes in Phase 6)
    │   ├── icon.svg
    │   ├── (auth)/         login and register, sharing one layout
    │   ├── dashboard/      layout + user, operator, admin, assistant
    │   └── payment/        layout + success, fail, cancel
    ├── components/
    │   ├── assistant/      HarvestAssistant, ChatBubble, ChatNotice, ChatWelcome, AssistantBatchCard
    │   ├── auth/           LoginForm, RegisterForm, GoogleButton, FormField
    │   ├── dashboard/      DashboardShell, DashboardTopbar, RoleGuard, AccountOverview, VerificationNotice
    │   ├── foundation/     ApiStatus, ToastDemo (used by the foundation page only)
    │   ├── payment/        PaymentResult, OrderSummary
    │   └── shared/         Logo, FadeIn, StatusBadge, AuthLinks
    ├── lib/
    │   ├── api.ts          apiFetch: calls the API with the JWT
    │   ├── auth-client.ts  BetterAuth client
    │   ├── chatStorage.ts  assistant chat in sessionStorage
    │   ├── districts.ts    the 64 districts (same list as the server)
    │   ├── format.ts       formatTaka, formatDate
    │   └── routes.ts       getDashboardPath, getSafeRedirect
    └── types/              assistant.ts, order.ts, user.ts
```

Pages in `src/app` stay small. A page sets its title, picks a guard and renders components. Anything that needs
state, the session or the browser is a client component in `src/components`.

`AGENTS.md` is written by `next dev` and is kept in the repository on purpose.

---

## 3. Requirements and installation

- **Node.js 20.9 or newer** (required by Next.js 16). The project is developed on Node 22 with npm 10.
- **The KrishiHaat API running** and reachable from this machine. Without it the pages still open, but login,
  dashboards, payment results and the assistant cannot load anything. Set the server up first by following its README.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site opens at <http://localhost:3000>. The badge at the top of the home page shows
"API and database connected" when the proxy reaches the server.

To log in right away, run `npm run seed` in the server project. The development accounts and their password are
listed in the server README (section 14).

---

## 4. Environment variables and the API proxy

The client has two variables. Both are read only by `next.config.ts`, on the server side.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `SERVER_URL` | in production | `http://localhost:5000` | Address of the Express API, without a trailing slash and without `/api`. |
| `ALLOWED_DEV_ORIGINS` | no | empty | Extra hostnames allowed to use the dev server, separated by commas. Write hostnames only, without `https://` and without a port. `*` stands for one part of the name. Only needed when `npm run dev` is opened through a tunnel or a cloud preview. `localhost` is always allowed. |

`.env.local`:

```bash
SERVER_URL=http://localhost:5000
# ALLOWED_DEV_ORIGINS=*.example-tunnel.com
```

`.env.local` is ignored by git (`.env*` is ignored, only `.env.example` is committed).

### No secrets in the client

- There is **no `NEXT_PUBLIC_*` variable**. Nothing from the environment is put into the browser bundle.
- The Gemini key, the SSLCommerz store password, the JWT secret and the database address belong to the server only.
  Do not add them here.

### The proxy

```ts
// next.config.ts
async rewrites() {
  return [{ source: "/api/:path*", destination: `${serverUrl}/api/:path*` }];
}
```

Browser code always calls a relative address such as `/api/users/me`. Next.js forwards it to
`SERVER_URL/api/users/me`.

This has three effects:

1. The browser only ever talks to the website's own address, so the session cookie is a normal first-party cookie
   and the pages make no cross-origin requests.
2. The address of the API is never written in browser code.
3. `SERVER_URL` is read **when the app is built** (and when `npm run dev` starts). After changing it, restart the dev
   server or build again.

---

## 5. Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with Turbopack on <http://localhost:3000> |
| `npm run build` | Production build into `.next/`. Also runs the TypeScript check. |
| `npm start` | Serves the production build. Run `npm run build` first. |
| `npm run lint` | ESLint over the project |
| `npx tsc --noEmit` | TypeScript check on its own (there is no separate npm script for it) |

To use another port, pass the Next.js flag through npm:

```bash
npm run dev -- --port 3001
```

If the client runs on an address other than `http://localhost:3000`, add that address to `CLIENT_URL` in the server's
`.env`. Otherwise the server refuses the login requests ([section 14](#14-troubleshooting)).

---

## 6. Pages and routes

This is the full list. It matches the route table printed by `npm run build`.

### Public

| Route | File | What it shows |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Foundation page: colours, fonts, buttons, badges, form fields, the API status badge, and login / register links (or a dashboard link when logged in). It will be replaced by the real home page. |
| `/login` | `src/app/(auth)/login/page.tsx` | Email and password login, Google button |
| `/register` | `src/app/(auth)/register/page.tsx` | Registration as buyer or farmer / operator, Google button |
| `/payment/success` | `src/app/payment/success/page.tsx` | Payment result ([section 9](#9-payment-result-pages)) |
| `/payment/fail` | `src/app/payment/fail/page.tsx` | Payment result |
| `/payment/cancel` | `src/app/payment/cancel/page.tsx` | Payment result |

The payment pages open without a login, but they only show an order to the buyer who owns it.

`(auth)` is a route group. It gives the login and register pages one shared layout and does not appear in the address.

### Dashboard (login required)

| Route | Who | What it shows now |
| --- | --- | --- |
| `/dashboard` | any logged-in account | Nothing of its own. It sends each account to the dashboard of its role. |
| `/dashboard/user` | buyer | Account overview |
| `/dashboard/operator` | operator | Verification notice ("waiting for admin verification" or "verified") and account overview |
| `/dashboard/admin` | admin | Account overview |
| `/dashboard/assistant` | any logged-in account | Harvest Assistant chat ([section 10](#10-harvest-assistant-and-chat-history)) |

The account overview loads the logged-in user's own record from `GET /api/users/me`.

The top bar of every dashboard page has the logo, links to "Dashboard" and "Harvest Assistant", the name and role of
the account, and the "Log out" button.

Any other address shows the default Next.js "not found" page.

---

## 7. Authentication and protected routes

Accounts and sessions are handled by BetterAuth on the Express server. The client uses the BetterAuth React client
(`src/lib/auth-client.ts`). It has no base URL, so it calls `/api/auth/*` on the website's own address and the proxy
forwards the requests. The session is an **HttpOnly cookie**: JavaScript cannot read it, and a page reload keeps the
user logged in.

### Registration (`/register`)

- The visitor chooses **Buyer** or **Farmer / Operator**. There is no way to choose admin, and the server rejects any
  other role.
- Fields: full name, email, password, phone, district (all 64 districts) and, for an operator, the farm / group name.
- The form checks the same rules as the server before sending: password of at least 6 characters with one uppercase
  and one lowercase letter, phone in the form `01XXXXXXXXX` (`01`, then 3 to 9, then 8 digits).
- The server checks everything again and decides the final role and verification status. A new operator starts
  unverified and sees the "waiting for admin verification" notice on the operator dashboard.
- After a successful registration the user is already logged in and lands on the dashboard of the chosen role.

### Login (`/login`)

| Server answer | What the user sees |
| --- | --- |
| success | Toast "Welcome back" with the user's name, then the dashboard or the page they originally asked for |
| 401 | Toast "Invalid email or password" |
| 429 | Toast "Too many attempts. Please wait a few seconds and try again." |

### Google

"Continue with Google" calls BetterAuth's social sign-in. It works only when the server has Google OAuth credentials.
Without them the button shows "Google login is not available right now. Please use your email and password."
An account created through Google is a buyer account. The real Google flow has not been run yet.

### Three layers of protection

| Layer | File | What it does |
| --- | --- | --- |
| 1. Before the page is sent | `src/proxy.ts` | Runs for `/dashboard/:path*`. No session cookie means a redirect to `/login?redirect=<the page that was asked for>`. It only looks at whether the cookie exists. |
| 2. In the dashboard layout | `src/components/dashboard/DashboardShell.tsx` | Loads the real session. If the cookie was there but the session is expired or deleted, it redirects to the login page. It waits until the session has loaded, so reloading a private page does not log a user out. |
| 3. Per page | `src/components/dashboard/RoleGuard.tsx` | `<RoleGuard role="operator">` shows the page only to that role. Another role gets the toast "You do not have access to that page" and is sent to its own dashboard. Without `role`, every logged-in account may enter (the assistant page). |

These three layers decide what the browser shows. They are for a good experience, not for security. **The real
permission check is done by the Express API on every request**, from the verified token and the role stored in the
database.

If the session cannot be loaded at all (for example no connection), `RoleGuard` shows
"We could not check your login. Please check your connection." with a "Try again" button instead of redirecting.

### Coming back after login

`?redirect=` is taken from the address bar, so it is checked by `getSafeRedirect` (`src/lib/routes.ts`). Only a path
inside this site is accepted: it must start with `/`, must not start with `//` and must not contain a backslash.
Anything else is ignored and the user goes to `/dashboard`.

### Logout

"Log out" calls BetterAuth's sign-out, which deletes the session on the server and the cookie. Then the client
forgets the JWT held in memory, removes the saved assistant chat, shows "You have logged out" and goes to `/`.

---

## 8. API communication and JWT handling

The protected Express routes expect `Authorization: Bearer <token>`. The browser cannot read the HttpOnly session
cookie, so the token is requested from the server:

```
1. Log in                      →  session cookie (HttpOnly)
2. GET /api/users/token        →  the cookie is exchanged for a JWT that lives 15 minutes
3. GET /api/users/me           →  sent with "Authorization: Bearer <token>"
```

All of this is inside one helper, `apiFetch` in `src/lib/api.ts`:

```ts
import { apiFetch } from "@/lib/api";
import type { User } from "@/types/user";

const user = await apiFetch<User>("/users/me");

const result = await apiFetch<AssistantReply>("/ai/chat", {
  method: "POST",
  body: JSON.stringify({ message: question, history }),
});
```

What `apiFetch` does:

- Adds `/api` in front of the path, so the request goes through the proxy.
- Gets a token from `/api/users/token` the first time and reuses it afterwards.
- Keeps the token **in a variable in memory only**. It is never written to `localStorage`, `sessionStorage` or a
  cookie. A page reload simply asks for a new one.
- Sets `Content-Type: application/json` when the request has a body.
- On a `401` it throws the token away, asks for a fresh one and repeats the request **once**. This covers a token that
  expired after 15 minutes.
- Returns the `data` field of the server's answer.
- For any other failed answer it throws `ApiError` with the HTTP `status` and the server's `message`
  (or "Something went wrong. Please try again."). Components use `error.status` to choose what to show.

`clearAccessToken()` is called on login, registration and logout, so one account never reuses the token of another.

The session itself (who is logged in, name, role, `isVerified`) comes from `authClient.useSession()`.

---

## 9. Payment result pages

After the payment page of SSLCommerz, the Express server redirects the buyer's browser to one of

```
/payment/success?tranId=<transaction id>
/payment/fail?tranId=<transaction id>
/payment/cancel?tranId=<transaction id>
```

All three pages render the same component, `src/components/payment/PaymentResult.tsx`. It loads the order with
`GET /api/orders/my/:tranId` and **chooses the message from the order saved on the server**, never from the address.
Opening `/payment/success?tranId=...` by hand for an unpaid order does not show a success.

| Saved order | Title on the page |
| --- | --- |
| `paymentStatus: paid` | "Payment successful" |
| `paymentStatus: refund_pending` | "Payment received, but the order could not be confirmed" (the batch ran out or was closed; the payment is marked for a refund) |
| `status: failed` | "Payment failed" |
| `status: cancelled` | "Payment cancelled" |
| still `pending` and `unpaid` | "Payment not confirmed yet", with a "Check again" button |

Under the message the page shows the order: batch, farm / group, quantity, total with delivery, order and payment
badges, and the transaction ID.

Other cases:

| Situation | What the page shows |
| --- | --- |
| No `tranId` in the address, or the server answers 404 | "We could not find this order". The server only returns the buyer's own orders, so somebody else's `tranId` ends here too. |
| The login ended while the buyer was paying (401) | "Log in to see your order", with a link that comes back to the same page after login |
| Any other error | "We could not load this order", with "Try again" |

> **Status:** the payment flow on the server is covered by automated tests against a stand-in gateway. No real
> SSLCommerz sandbox payment has been made yet, because there are no sandbox store credentials. The steps for a real
> test are in the server README. The order form that starts a payment is part of Phase 6.

---

## 10. Harvest Assistant and chat history

`/dashboard/assistant` is a chat with the Harvest Assistant. It is open to every logged-in account and linked from
the dashboard top bar.

Files: `src/app/dashboard/assistant/page.tsx`, `src/components/assistant/*`, `src/lib/chatStorage.ts`,
`src/types/assistant.ts`.

### How a question is answered

- The page calls only our own API: `POST /api/ai/chat` with `{ message, history }`.
- The Gemini API key lives on the Express server. The client has no Gemini variable and the browser never sends a
  request to Google.
- The server keeps no chat. Each question therefore carries the last 12 messages of the conversation as `history`
  (text only, without the batch cards).
- The answer is shown as plain text, never as HTML.
- Under an answer the page shows a **"Live from KrishiHaat"** card for each batch the answer talks about. The price,
  stock, harvest date, minimum order and delivery charge on a card come from MongoDB, not from the AI's sentence.
- An empty chat greets the user by first name and offers four starter questions, one of them in Bangla.

### Typing and sending

- Enter sends. Shift + Enter makes a new line. Enter does not send while a Bangla keyboard is still composing a letter.
- A question can be up to 1000 characters. A counter shows the length.
- While an answer is on its way, a typing indicator is shown and a second question cannot be sent.

### When a question is not answered

Each problem has its own notice in the chat (`ChatNotice.tsx`):

| Server answer | Notice |
| --- | --- |
| 429 | "The assistant needs a short break" (the Gemini quota is used up) |
| 503 | "The assistant is not available" (the server has no working Gemini key) |
| 401 | "Please log in again", with a link that returns to this page |
| 400, another error, or no connection | "That question was not answered" |

The question stays on the screen with a "Try again" button. It is **not** added to the conversation until it has an
answer, so a failed question is never sent to the AI as history.

### Chat history

The conversation is kept in the browser's `sessionStorage` under the key `krishihaat-assistant-chat`.

- It survives a page reload and a visit to another page in the same tab.
- It is gone when the tab is closed. Another tab starts with an empty chat.
- It is saved together with the email of the account. A chat saved by another account in the same tab is never shown.
- "Clear chat" removes it. So does "Log out".
- If the browser blocks storage, the chat still works. It just does not survive a reload.
- Nothing is stored on the server.

> **Status:** the assistant's server code is covered by automated tests against a stand-in for the Gemini API.
> **No real Gemini answer has been received yet**, because there is no API key. Until the server gets one, this page
> shows the "not available" notice for every question.

---

## 11. UI libraries, styling and components

### Tailwind CSS 4 and DaisyUI 5

Everything is set up in `src/app/globals.css`. There is no `tailwind.config` file.

- `@plugin "daisyui"` with the built-in themes switched off.
- Two themes of our own:
  - `krishihaat` (light, default): cream background, leaf green primary, clay secondary, harvest gold accent.
  - `krishihaat-dark`: defined and ready, but not used yet. The root layout sets `data-theme="krishihaat"`.
- Components use the DaisyUI colour names (`bg-base-100`, `text-primary`, `badge-success`, ...), never fixed colour
  codes, so both themes work with the same markup.
- Two shared utilities:
  - `container-page`: the same maximum width (80rem) and side padding on every page.
  - `eyebrow`: the small uppercase label above a heading.
- A visible focus outline for keyboard users on every focusable element.

### Fonts

Loaded with `next/font/google` in `src/app/layout.tsx`, so they are served from the site itself.

- **Fraunces** for headings (`font-display`, and every `h1` to `h4`).
- **DM Sans** for everything else.

### Motion

- `FadeIn` (`components/shared/FadeIn.tsx`) fades a block up once when it scrolls into view.
- Chat messages slide in. The chat is wrapped in `<MotionConfig reducedMotion="user">`.
- `globals.css` also switches CSS animations and transitions off for people who ask their device for reduced motion.

### Sonner

One `<Toaster position="top-right" richColors closeButton />` in the root layout. Every notification is a toast.
The app never uses the browser's `alert()`.

### Lucide React

All icons. Decorative icons carry `aria-hidden="true"`, and a button that shows only an icon has an `aria-label`.

### Reused components

| Component | Used for |
| --- | --- |
| `shared/Logo` | The KrishiHaat mark, an original inline SVG |
| `shared/StatusBadge` | `OrderStatusBadge` and `PaymentStatusBadge`: one label and colour per status, the same on every page |
| `shared/FadeIn` | Scroll animation |
| `shared/AuthLinks` | Login / register links, or a dashboard link when logged in |
| `auth/FormField` | Label, input, hint and error message of a form field |
| `dashboard/RoleGuard` | Role check around a dashboard page |
| `dashboard/AccountOverview` | The account card on each dashboard |

Helpers in `src/lib/format.ts`: `formatTaka(2350)` gives `৳2,350`, and `formatDate` prints a date such as
`10 Jan 2027` as the day it is in Bangladesh.

---

## 12. Responsive design

The layouts are written for a phone first and widen at the standard Tailwind breakpoints:
`sm` 640px, `md` 768px, `lg` 1024px.

| Part | Phone | Wider screens |
| --- | --- | --- |
| Page width (`container-page`) | 1rem side padding | 1.5rem from `sm`, 2rem from `lg`, never wider than 80rem |
| Login and register | Logo above a single form column | From `lg`: a dark panel with the logo and three selling points on the left, the form on the right |
| Register form | Account type cards, phone and district stacked | From `sm`: two columns |
| Dashboard top bar | Icons only for "Dashboard", "Harvest Assistant" and "Log out" (each with an accessible name). Name and role hidden. | Name and role and the "Log out" text from `sm`, link labels from `md` |
| Account overview | One column | Two columns from `sm`, three from `lg` |
| Harvest Assistant | Intro text and keyboard hint hidden so the chat and its input fit on one screen. Message area 46% of the screen height, bubbles up to 85% wide. | From `sm`: intro and hint shown, message area 56% of the screen height, bubbles up to 75% wide |
| Payment result | One card, order details in one column | Details in two columns from `sm` |
| Foundation page | Cards in one column | Two columns from `lg`, larger heading sizes at `sm` and `lg` |

Long values that could push a page sideways are allowed to wrap: the transaction ID breaks anywhere, and names,
emails and chat text break inside words.

> **Status:** this section describes what the code does. The layouts have not been measured with an automated
> browser check and there are no screenshots yet. Please check each page at phone, tablet and desktop width in the
> browser's device toolbar before submission.

---

## 13. Lint, typecheck and production build

```bash
npm run lint        # ESLint
npx tsc --noEmit    # TypeScript
npm run build       # production build
```

All three finish without errors or warnings on the current code. The build ends with this route table:

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /dashboard
├ ○ /dashboard/admin
├ ○ /dashboard/assistant
├ ○ /dashboard/operator
├ ○ /dashboard/user
├ ○ /icon.svg
├ ○ /login
├ ○ /payment/cancel
├ ○ /payment/fail
├ ○ /payment/success
└ ○ /register

ƒ Proxy (Middleware)

○  (Static)  prerendered as static content
```

The pages are static shells. Everything personal is loaded in the browser after the session is known.

To try the production build locally:

```bash
npm run build
npm start           # http://localhost:3000
```

There are no automated tests in the client yet.

---

## 14. Troubleshooting

| Problem | Likely cause and fix |
| --- | --- |
| The badge on the home page says "API is not reachable" | The Express server is not running, or `SERVER_URL` points to the wrong address. Start the server, check `SERVER_URL` in `.env.local`, then restart `npm run dev`. |
| `SERVER_URL` was changed but nothing happened | It is read when the dev server starts and when the app is built. Restart or rebuild. |
| Login or registration fails with "Invalid origin" | The address in the browser is not listed in the server's `CLIENT_URL`. Add it there (several addresses can be separated by commas) and restart the server. |
| Login works, but every dashboard page returns to `/login` | The session cookie is not being kept. Use the same address for the whole visit (do not mix `localhost` and `127.0.0.1`), and check in the browser's developer tools that the cookie was stored. |
| Through a tunnel or cloud preview the dev site does not load or react properly | In development Next.js blocks requests for its dev assets from hostnames it does not know. Add the hostname to `ALLOWED_DEV_ORIGINS` and restart `npm run dev`. |
| "Too many attempts. Please wait a few seconds and try again." | The server limits sign-in and sign-up attempts when it runs in production mode. Wait about ten seconds. |
| "Google login is not available right now" | The server has no Google OAuth credentials. See the server README. |
| An operator sees "waiting for admin verification" | Expected for a new operator. An admin has to verify the account. |
| "You do not have access to that page" | The page belongs to another role. The account is sent to its own dashboard. |
| The assistant always answers "The assistant is not available" | The server has no working `GEMINI_API_KEY`. Nothing can be fixed in the client. |
| The assistant answers "The assistant needs a short break" | The Gemini quota is used up. Try again later. |
| A payment page says "We could not find this order" | The address has no `tranId`, the `tranId` is wrong, or the order belongs to another account. |
| A payment page says "Payment not confirmed yet" after paying | The server has not received a verified payment for this order yet. Press "Check again". On a deployed site, check that the server's `SERVER_URL` is its public address so SSLCommerz can reach it. |
| After a payment the browser opens the wrong site | The server builds that address from its `CLIENT_URL`. Fix it in the server's `.env`. |
| The assistant chat disappeared | It lives in `sessionStorage`: it ends with the tab, with "Clear chat" and with logout. |
| `npm run build` fails with a `useSearchParams` / Suspense message | A component that reads the URL must be rendered inside `<Suspense>`, like `LoginForm` and `PaymentResult`. |

---

## 15. Deployment

**The client is not deployed yet.** There is no live link, and nothing below has been run on a real host. These are
the settings the code needs.

**What the host must provide**

- It must run the Next.js server (`npm run build`, then `npm start`). A static export is not enough: the `/api`
  rewrite and `src/proxy.ts` both need the Next.js server.
- Node.js 20.9 or newer.

**Settings**

| Setting | Value |
| --- | --- |
| Install command | `npm install` |
| Build command | `npm run build` |
| Start command | `npm start` |
| Environment variable | `SERVER_URL` = public `https` address of the deployed API, set **before** the build |

`ALLOWED_DEV_ORIGINS` is for development only and is not needed on a host.

**On the server side** (details in the server README)

- `CLIENT_URL` must be the public address of this site. The server uses it for the allowed login origins, for the
  Google callback address and for the redirect back to the payment result pages.
- For Google login, the authorized redirect URI in Google Cloud Console is
  `<address of this site>/api/auth/callback/google`.

**Order**

1. Deploy the API and note its address.
2. Set `SERVER_URL` here and deploy the client.
3. Put the client's address into the server's `CLIENT_URL` and restart the server.

**After deploying, check**

- The home page badge says "API and database connected".
- Register, log in, reload a dashboard page: the user stays logged in.
- Open `/dashboard/user` in a private window: it goes to the login page and comes back after login.
- Reload every route in [section 6](#6-pages-and-routes) directly from the address bar: no 404.

---

## 16. Security notes

- No secret is stored in this repository or in the browser bundle. `.env.local` is ignored by git.
- The session cookie is HttpOnly. The JWT is held in memory only and lives 15 minutes.
- Everything the client checks (form rules, role guards, the `?redirect=` path) is repeated or decided by the server.
  The client never sends a role, an owner or a price that the server trusts.
- Text from the AI and from the database is rendered as plain text. `dangerouslySetInnerHTML` is not used anywhere.
- The payment pages never trust the address they were opened with. They show what the server has saved.
