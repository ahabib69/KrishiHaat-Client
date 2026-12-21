# KrishiHaat Client

The website of **KrishiHaat**, a farm-to-home harvest pre-order platform for Bangladesh. Families reserve a share of a
harvest in kilograms before it is cut, pay in BDT, and the farmer group sends it after the harvest.

This repository holds only the Next.js frontend. The Express API, the database and every secret live in the separate
KrishiHaat server repository, which has its own README.

> Assignment ID: `Assignment-10_CAT_0008`
>
> The official assignment does not require an exact number of README headings. This sectioned README is organized for navigation and documents the client implementation and its current status.
>
> **Live URL:** https://krishi-haat-client.vercel.app (Vercel Production deployment).

## Contents

1. [What exists today and what is verified](#1-what-exists-today-and-what-is-verified)
2. [Tech stack and architecture](#2-tech-stack-and-architecture)
3. [Requirements and installation](#3-requirements-and-installation)
4. [Environment variables and the API proxy](#4-environment-variables-and-the-api-proxy)
5. [Commands](#5-commands)
6. [Pages and routes](#6-pages-and-routes)
7. [Authentication and protected routes](#7-authentication-and-protected-routes)
8. [API communication and JWT handling](#8-api-communication-and-jwt-handling)
9. [Marketplace, batch page and ordering](#9-marketplace-batch-page-and-ordering)
10. [Payment result pages](#10-payment-result-pages)
11. [Harvest Assistant and chat history](#11-harvest-assistant-and-chat-history)
12. [UI libraries, styling and components](#12-ui-libraries-styling-and-components)
13. [Responsive design](#13-responsive-design)
14. [Lint, typecheck and production build](#14-lint-typecheck-and-production-build)
15. [Troubleshooting](#15-troubleshooting)
16. [Deployment](#16-deployment)
17. [Security notes](#17-security-notes)
18. [PDF invoices](#18-pdf-invoices)
19. [Language and theme preferences](#19-language-and-theme-preferences)
20. [Submission readiness and known limits](#20-submission-readiness-and-known-limits)

---

## 1. What exists today and what is verified

The project is built in phases. The client feature set was completed through Phase 8, with Phase 10–12 proxy and deployment hardening added afterwards. This README describes the current source; the production client is deployed on Vercel and its `/api/health` proxy is verified against the live Render API. Real SSLCommerz sandbox, Gemini and Google OAuth checks remain outstanding.

**Built**

- Design system: two DaisyUI themes, fonts, toasts, status badges, logo.
- A navbar and a footer shared by every page.
- The home page, the marketplace (`/batches`), the batch page with the order form (`/batches/[id]`), the about page
  and a "page not found" page.
- Registration and login with email and password, plus the "Continue with Google" button.
- Protected dashboards for the three roles, with a menu for the pages of the logged-in role:
  - **Buyer:** overview with the buyer's numbers, order history, payment history.
  - **Operator:** overview with numbers and a sales chart, add a batch, list of own batches, and one page per batch
    to edit it, change its status, delete it and see its orders.
  - **Admin:** overview with numbers and two charts, users (verify operators), crops (add, edit, hide, delete),
    all batches, all transactions.
- A profile page for every account. The navbar shows the new name and photo at once. The same navbar also has language and theme controls.
- The three payment result pages.
- The Harvest Assistant chat page.
- Three Phase 8 additions: server-generated PDF invoices for paid orders, an English/Bangla interface switch, and persistent light/dark themes.

**Not built yet**

- Changing a role or deleting an account from the admin pages. The API has no route for it, and the assignment asks
  only for operator verification.
- Editing or cancelling another operator's batch as admin. The admin's batch page is a read-only list.
- Contact details and social links in the footer. They appear as soon as real values are written in
  `src/lib/site.ts` ([section 12](#12-ui-libraries-styling-and-components)). Until then the footer shows none.
- The production site is live at https://krishi-haat-client.vercel.app; deployment screenshots have not yet been added to this README.

**Verified, and how**

The pages were checked with headless Chromium (Playwright) against the production build and the real local Express API/MongoDB seed. The browser scripts are kept outside this repository, so the client itself has no test runner. The final Phase 8 results are summarized in the tables below; no public deployment or real external-service test is claimed.

| Part | How it was checked | With the real external service? |
| --- | --- | --- |
| Home, marketplace, about, not found | Browser run: real batches on the cards, search, category, district, the three sort orders, 9 cards per page, page links, filters kept in the address after a reload, back and forward, "Clear filters", empty result, API failure with "Try again" | yes, real API and database |
| Batch page | Browser run: every field of an open batch, sold-out, dispatched, delivered and cancelled batches, an unknown ID, a broken ID, a broken image link | yes, real API and database |
| Passed or unreadable harvest date | Browser run with the API answer changed on its way to the page (the seed has no such batch): "Ordering closed", no form, "Date not available" | the page yes. The server rule is covered by the server tests |
| Who sees the order form | Browser run as guest, buyer, operator and admin. The API was also called directly as operator and admin: 403 | yes |
| Order form | Browser run: every validation message, the estimate, the server messages for too little stock and for a sold-out batch | yes for the form and the API. The payment page itself: see the next row |
| Ordering and paying | Browser run from "Place order and pay" to the result page for a paid, a failed and a cancelled payment, with the stock checked in MongoDB after each step | **No.** SSLCommerz was a local stand-in. No real sandbox payment has been made, because there are no sandbox store credentials. Without credentials the form shows the server's "Online payment is not available right now" message |
| Login, registration, logout, route protection | Browser run for the three roles, including coming back to the page that was asked for | yes, BetterAuth runs inside the API |
| Google login | Only the "not available" path: without Google credentials the button shows a toast | **No.** The Google flow has never been run |
| Harvest Assistant | Browser run of the chat page | **No.** Gemini was a local stand-in. No real Gemini answer has been received yet, because there is no API key |
| Buyer dashboard | Browser run as two buyers: the numbers, order cards and payment rows equal the API answers, the status filter, a reload on every page, the pages of the other roles are refused | yes, real API and database |
| Operator dashboard | Browser run: every form message, a batch created, edited, dispatched, delivered, cancelled and deleted with the result checked through the API, delete refused for a batch with paid orders, the orders of a batch, another operator refused (403), the "refund pending" wording after a cancellation | yes, real API and database |
| Admin dashboard | Browser run: numbers and both charts against the API, user search and filter, an operator verified and unverified (and what that operator can do right after each), crop added, edited, hidden, shown, deleted, delete refused for a crop in use, all batches, all transactions | yes, real API and database |
| Profile | Browser run for the three roles: saved values, form messages, the navbar name and photo right after saving, a broken photo link, and the profile route refusing a role, an email or a verification sent by hand | yes, real API and database |
| A new order in the dashboards | Browser run: a buyer orders and pays 3 kg, then the buyer's, the operator's and the admin's numbers, lists and charts are compared with before | **No** for the payment itself: SSLCommerz was the same local stand-in as above. The dashboards, the API and the database were real |
| Layout on phone, tablet and desktop | Browser run at 390, 820 and 1440 px wide for guest, buyer, operator and admin pages, the dashboard pages included: the page never scrolls sideways, one `h1`, headings in order, every field has a label, no broken image, no console error | not applicable |
| Text contrast | Calculated in the browser from the colours of every visible text on the public pages and on every dashboard page of the three roles (also with form errors and a confirm dialog open) at 390, 820 and 1440 px: nothing below WCAG AA (4.5 : 1, or 3 : 1 for large text). Disabled buttons and placeholder text are not part of that rule and were not counted | not applicable |
| API proxy | `GET /api/health` on the client's address returns the Express health answer | not applicable |
| PDF invoices | Browser checks: only paid/refund-pending orders show the download button, two PDFs match the saved order/payment fields, and a guest or another buyer is refused | Seed payment records only; no real SSLCommerz payment |
| English/Bangla | Language toggle, saved preference, early `<html lang>` script, navigation persistence and 53-page snapshots in both languages | not applicable |
| Light/dark theme | 25 browser checks for persistence, reload, navigation, keyboard use and the themed toaster; 240 contrast page views across both languages/themes at 390 and 1440 px | not applicable |

The static checks are ESLint, the TypeScript compiler and the production build
([section 14](#14-lint-typecheck-and-production-build)). The server has its own test suite.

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
| Charts | Recharts 3 (operator and admin dashboards) |
| Linting | ESLint 10 with `eslint-config-next` (core web vitals + TypeScript rules) |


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
  the URL (`useSearchParams`, `usePathname` on `/batches/[id]`) sit inside a `<Suspense>` boundary, which is why the
  navbar, the marketplace, the login form and the payment result are wrapped in one.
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
├── public/images/          hero-mangoes.jpg (home page photo)
└── src/
    ├── proxy.ts            session-cookie check for /dashboard/*
    ├── app/
    │   ├── layout.tsx      root layout: fonts, theme, navbar, footer, <Toaster />
    │   ├── globals.css     Tailwind, DaisyUI themes, shared utilities
    │   ├── page.tsx        home page
    │   ├── error.tsx       shown when a page crashes
    │   ├── not-found.tsx   shown for an unknown address
    │   ├── icon.svg
    │   ├── about/          about page
    │   ├── batches/        marketplace, and [id]/ for one batch
    │   ├── (auth)/         login and register, sharing one layout
    │   ├── dashboard/      layout, then one folder per role and two shared pages:
    │   │                   user/ (overview, orders, payments)
    │   │                   operator/ (overview, add-batch, my-batches, my-batches/[id])
    │   │                   admin/ (overview, users, crops, batches, transactions)
    │   │                   profile/, assistant/
    │   └── payment/        layout + success, fail, cancel
    ├── components/
    │   ├── assistant/      HarvestAssistant, ChatBubble, ChatNotice, ChatWelcome, AssistantBatchCard
    │   ├── auth/           LoginForm, RegisterForm, GoogleButton, FormField
    │   ├── batch/          BatchBrowser, BatchFilters, BatchGrid, BatchCard, Pagination, BatchImage,
    │   │                   BatchStatusBadge, BatchDetails, BatchDetailsSkeleton, OrderPanel, OrderForm
    │   ├── dashboard/      DashboardShell, DashboardNav, RoleGuard, PageHeading, StatCard, ListSkeleton,
    │   │   │               PaymentsTable, ProfileForm, AccountOverview, VerificationNotice
    │   │   ├── user/       BuyerOverview, OrderHistory, OrderCard, PaymentHistory
    │   │   ├── operator/   OperatorOverview, SalesByBatchChart, AddBatch, BatchForm, MyBatches, ManageBatch,
    │   │   │               BatchOrdersTable
    │   │   └── admin/      AdminOverview, RevenueByCategoryChart, BatchStatusChart, UserManager, CropManager,
    │   │                   CropForm, AllBatches, AllTransactions
    │   ├── home/           LatestBatches, HarvestCalendar
    │   ├── payment/        PaymentResult, OrderSummary
    │   └── shared/         Navbar, Footer, Logo, SocialIcons, SectionHeading, FadeIn, StatusBadge,
    │                       EmptyState, ErrorState, FlashToast, ConfirmModal, UserAvatar
    ├── hooks/
    │   ├── usePublicData.ts  loads a public API path, with loading, error and retry
    │   └── useApiData.ts     the same for a private path (sends the JWT), plus refresh after a change
    ├── lib/
    │   ├── api.ts          apiFetch (with the JWT) and publicFetch (public routes)
    │   ├── auth-client.ts  BetterAuth client
    │   ├── batch.ts        categories, sort options, status labels, filters <-> URL, "can this batch be ordered?"
    │   ├── chart.ts        colours and number formats shared by the charts
    │   ├── chatStorage.ts  assistant chat in sessionStorage
    │   ├── districts.ts    the 64 districts (same list as the server)
    │   ├── flash.ts        a toast message that survives one page load
    │   ├── formErrors.ts   puts the field errors of an API answer under the form fields
    │   ├── format.ts       formatTaka, formatDate, formatKg
    │   ├── routes.ts       getDashboardPath, getSafeRedirect
    │   └── site.ts         contact details and social links for the footer (empty until filled in)
    └── types/              assistant.ts, batch.ts, order.ts, payment.ts, stats.ts, user.ts
```

Pages in `src/app` stay small. A page sets its title, picks a guard and renders components. Anything that needs
state, the session or the browser is a client component in `src/components`. The home and about pages are the
exception: they are mostly text, so the text is written in the page file.

`AGENTS.md` is written by `next dev` and is kept in the repository on purpose.

---

## 3. Requirements and installation

- **Node.js 20.9 or newer** (required by Next.js 16). The project is developed on Node 22 with npm 10.
- **The KrishiHaat API running** and reachable from this machine. Without it the pages still open, but the
  batches, login, dashboards, payment results and the assistant cannot load anything. Set the server up first by following its README.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site opens at <http://localhost:3000>. The home page shows the latest open batches when the proxy reaches the
server. When it does not, that part of the page says "We could not load the latest batches" with a "Try again" button.

To see batches and log in right away, run `npm run seed` in the server project. It adds the crops, the batches and
the development accounts. The accounts and their password are listed in the server README (section 14).

---

## 4. Environment variables and the API proxy

The client has three environment variables. `SERVER_URL` and `ALLOWED_DEV_ORIGINS` are read by `next.config.ts`; `API_PROXY_SHARED_SECRET` is read only by the server-side `src/proxy.ts` for deployed API requests.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `SERVER_URL` | in production | `http://localhost:5000` | Address of the Express API, without a trailing slash and without `/api`. |
| `ALLOWED_DEV_ORIGINS` | no | empty | Extra hostnames allowed to use the dev server, separated by commas. Write hostnames only, without `https://` and without a port. `*` stands for one part of the name. Only needed when `npm run dev` is opened through a tunnel or a cloud preview. `localhost` is always allowed. |
| `API_PROXY_SHARED_SECRET` | deployed Vercel only | empty locally | Server-side secret shared with Render. The Proxy replaces any client-supplied internal headers before the `/api` rewrite; never use a `NEXT_PUBLIC_` prefix. |

`.env.local`:

```bash
SERVER_URL=http://localhost:5000
# ALLOWED_DEV_ORIGINS=*.example-tunnel.com
```

`.env.local` is ignored by git (`.env*` is ignored, only `.env.example` is committed).

### No secrets in the client

- There is **no `NEXT_PUBLIC_*` variable**. The API proxy secret is read only by the server-side Next.js Proxy and is never sent to browser code.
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

On deployed Vercel environments, `src/proxy.ts` strips caller-supplied internal headers and adds the server-only
`API_PROXY_SHARED_SECRET` before the rewrite. It forwards only a single valid Vercel-provided client IP. Render uses
that IP only when the shared secret validates and ignores its raw `X-Forwarded-For` chain. Direct Render API requests
remain available but use the socket peer for rate limiting, so they share a coarser bucket. Keep the secret identical in
Vercel and Render and never expose it to the browser.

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
`.env`. Otherwise the server refuses the login requests ([section 15](#15-troubleshooting)).

---

## 6. Pages and routes

This is the full list. It matches the route table printed by `npm run build`.

Every page has the same navbar and footer (`src/app/layout.tsx`):

- **Navbar:** logo, Home, Browse Batches, About, language and theme switches, with the current page marked. A visitor gets "Log in" and
  "Register". A logged-in account gets its name, a role badge (Buyer, Operator or Admin), "Harvest Assistant",
  "Dashboard" (the dashboard of its role) and "Log out". Below the `lg` width the page links and account actions move into a menu button; the language and theme switches stay visible.
- **Footer:** short description, page links, one link per category, account links, and the copyright line with the
  current year. A contact block and social icons are shown only for the values filled in `src/lib/site.ts`.

### Public

| Route | File | What it shows |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Home page: hero with "Browse Harvest" and "Explore Batches", the 6 newest open batches from the API, categories, how KrishiHaat works, what buyers and farmer groups get, trust and transparency, and the harvest calendar (the crops from `GET /api/crops`) |
| `/batches` | `src/app/batches/page.tsx` | Marketplace: search, filters, sorting, 9 batches per page ([section 9](#9-marketplace-batch-page-and-ordering)) |
| `/batches/[id]` | `src/app/batches/[id]/page.tsx` | One batch with the order panel ([section 9](#9-marketplace-batch-page-and-ordering)) |
| `/about` | `src/app/about/page.tsx` | Why KrishiHaat exists, the pre-order model, what each side gets, how orders are kept honest, mission and vision |
| `/login` | `src/app/(auth)/login/page.tsx` | Email and password login, Google button |
| `/register` | `src/app/(auth)/register/page.tsx` | Registration as buyer or farmer / operator, Google button |
| `/payment/success` | `src/app/payment/success/page.tsx` | Payment result ([section 10](#10-payment-result-pages)) |
| `/payment/fail` | `src/app/payment/fail/page.tsx` | Payment result |
| `/payment/cancel` | `src/app/payment/cancel/page.tsx` | Payment result |
| any other address | `src/app/not-found.tsx` | "Nothing grows on this page", with links to the marketplace and the home page |

The home and about pages contain no numbers, partners or certificates of their own. Everything that looks like data
(batches, prices, stock, crops, seasons) is loaded from the API.

The payment pages open without a login, but they only show an order to the buyer who owns it. Paid orders (including a recorded `refund_pending` payment) can download an invoice generated by the server from the saved order and verified payment.

`(auth)` is a route group. It gives the login and register pages one shared layout and does not appear in the address.

If a page crashes while it is drawn, `src/app/error.tsx` shows "Something went wrong" with a "Try again" button
instead of a blank screen.

### Dashboard (login required)

Every dashboard page has the dashboard menu: a column on the left from the `lg` width, one row above the page on
smaller screens. It lists the pages of the logged-in role, then "Harvest Assistant" and "Profile", and marks the
open page. The menu only decides what is offered. Who may open a page is decided by `RoleGuard` and, for the
data, by the API.

| Route | Who | What it shows |
| --- | --- | --- |
| `/dashboard` | any logged-in account | Nothing of its own. It sends each account to the dashboard of its role. |
| `/dashboard/user` | buyer | Paid orders, kilograms ordered, total spent, upcoming deliveries, a notice when an order waits for a refund, the three newest orders, the account |
| `/dashboard/user/orders` | buyer | Every own order as a card, newest first, with a status filter |
| `/dashboard/user/payments` | buyer | Every own payment attempt: date, transaction ID, crop, card type, amount, result |
| `/dashboard/operator` | operator | Verification notice, total and open batches, kilograms sold, revenue, a chart and a table of the best-selling batches, the account |
| `/dashboard/operator/add-batch` | operator | The form for a new batch. An unverified operator sees the "waiting for admin verification" notice instead of the form |
| `/dashboard/operator/my-batches` | operator | Own batches with stock, price and status, a status filter, "Manage" and "Delete" |
| `/dashboard/operator/my-batches/[id]` | operator, owner | One batch: its numbers, edit form, status buttons, delete, and its paid orders with the delivery details |
| `/dashboard/admin` | admin | Accounts, operators, operators waiting for verification, batches, paid orders, kilograms sold, revenue, two charts, the account |
| `/dashboard/admin/users` | admin | Every account with search and a filter. "Verify" and "Remove verification" for operators |
| `/dashboard/admin/crops` | admin | The crop catalog, hidden crops included: add, edit, hide or show, delete |
| `/dashboard/admin/batches` | admin | The batches of every operator in every status, with search and a status filter (read only) |
| `/dashboard/admin/transactions` | admin | Every payment attempt with the buyer and the operator, and a result filter |
| `/dashboard/profile` | any logged-in account | Name, phone, district, address, photo link, and the farm name for operators |
| `/dashboard/assistant` | any logged-in account | Harvest Assistant chat ([section 11](#11-harvest-assistant-and-chat-history)) |

#### How the dashboard pages load data

Each list or number comes from one API request made by `useApiData` (`src/hooks/useApiData.ts`), which gives the
page four states: a skeleton while loading, an error box with "Try again", an empty state with a next step, or the
data. After a change (a batch saved, an operator verified, a crop deleted) the page asks the API again instead of
editing its own copy, so the screen always shows what the database holds.

**No total is calculated in the browser.** Every number on the three overview pages and every chart value comes
from a MongoDB aggregation on the server (`GET /api/user/stats`, `/api/operator/stats`, `/api/admin/stats`).

#### Buyer

- An order card shows the batch photo, title, farm, quantity and price, delivery charge, total, harvest date, the
  delivery details, the transaction ID, and the two badges for order status and payment status.
- A sentence under the card says what the status means for the buyer, for example that an unpaid order holds no
  stock, or that a cancelled order is waiting for a refund. **A refund is never shown as sent.** KrishiHaat only
  records "refund pending".
- The payment history lists failed and cancelled attempts too, with what SSLCommerz reported: Verified, Failed or
  Cancelled.

#### Operator

- **Add batch** (`BatchForm.tsx`): crop (active crops of the catalog), title, description, photo link, district,
  harvest date (tomorrow at the earliest), total quantity, price per kg, minimum order and delivery charge per order.
  The rules are the server's rules, checked in the form first; a message from the server is shown under its field.
  The form sends no owner, no status and no stock. The server fills them in from the login.
- **Manage batch** (`ManageBatch.tsx`): an open batch can be edited (only the changed fields are sent), marked as
  dispatched or cancelled, or deleted. A dispatched batch can only be marked as delivered. Delivered and cancelled
  batches are final. The page offers only the buttons the status allows, and the API checks the same rules again.
- Every status change and every delete asks first in a dialog (`ConfirmModal`) that says what will happen. The
  cancel dialog says plainly that confirmed orders become "refund pending" and that the refunds have to be arranged
  with the buyers.
- A batch with paid orders cannot be deleted. The server refuses it and its message is shown as a toast.
- The orders table shows the buyer's name, phone, address and district, the quantity, the total and both statuses.
  Only paid orders are listed, and only for the operator who owns the batch.
- An unverified operator can open the pages and read, but the form is replaced by the verification notice and the
  API refuses every change with 403.

#### Admin

- **Users** (`UserManager.tsx`): search by name, email or farm, and a filter for buyers, operators, admins and
  "waiting for verification". "Verify" works at once. "Remove verification" asks first. The operator's own
  dashboard follows on its next request, because the server reads the account from the database every time.
- **Crops** (`CropManager.tsx`, `CropForm.tsx`): name, category, season, photo link and description. A crop that
  batches use cannot be deleted: the server's message "This crop is used by existing batches and cannot be deleted.
  Deactivate it instead." is shown as a toast, and "Deactivate" hides the crop from the catalog and from the
  add-batch form.
- **Charts** (Recharts): revenue by crop category and batches by status. Under each chart the same numbers are
  listed as a table or a list, so they do not depend on reading a chart.

#### Profile

`ProfileForm.tsx` saves through BetterAuth (`authClient.updateUser`), so the session is refreshed and the navbar
shows the new name and photo without a reload. The email address and the account type are shown but cannot be
changed. The form sends only name, photo link, phone, district and address (and the farm name for an operator).
The server accepts no other key on this route, so a role or a verification sent by hand is refused with 400.
A photo link that does not load falls back to the first letter of the name (`UserAvatar.tsx`).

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
| success | The dashboard of the account's role, or the page they originally asked for, with the toast "Welcome back" and the user's name |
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
| 2. In the dashboard layout | `src/components/dashboard/DashboardShell.tsx` | Loads the real session. If the cookie was there but the session is expired or deleted, it redirects to the login page. If the session ends while a dashboard page is open (logout in another tab), it goes to the home page. It waits until the session has loaded, so reloading a private page does not log a user out. |
| 3. Per page | `src/components/dashboard/RoleGuard.tsx` | `<RoleGuard role="operator">` shows the page only to that role. Another role gets the toast "You do not have access to that page" and is sent to its own dashboard. Without `role`, every logged-in account may enter (the assistant and the profile page). |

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

"Log out" in the navbar calls BetterAuth's sign-out, which deletes the session on the server and the cookie. Then the
client removes the saved assistant chat and loads `/` again, where the toast "You have logged out" is shown. The JWT
held in memory is gone with the old page.

### Why login, registration and logout load the page again

After a successful login, registration or logout the browser makes a full page load (`window.location.replace`)
instead of a navigation inside the Next.js router. The reason was found in the production build: links are loaded
ahead there, and a visitor's router remembers that `/dashboard` answers with a redirect to the login page. A
navigation inside the router right after the login followed that remembered redirect and showed the login page again.
A full page load starts with an empty router and an empty token, so one account can never see what the router or
`apiFetch` kept for another one.

A toast shown just before a page load would disappear with the old page. `src/lib/flash.ts` therefore keeps the
message in `sessionStorage` for that moment, and `FlashToast` in the root layout shows it once on the new page.
For the same reason the two private links in the footer ("My dashboard", "Harvest Assistant") are not loaded ahead.

A logged-in account that opens `/login` or `/register` by hand still sees the form. The navbar above it shows the
account and the way to the dashboard.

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

Login, registration and logout load the page again ([section 7](#7-authentication-and-protected-routes)), which
empties that variable. One account therefore never reuses the token of another.

The public pages use a second, smaller helper from the same file. `publicFetch("/batches?page=2")` calls the API
without asking for a token, so a visitor who is not logged in never causes a failed token request. It returns the
whole answer, because the batch list has `total`, `page` and `totalPages` next to `batches`. When the request cannot
be sent at all it throws `ApiError` with "Could not reach KrishiHaat. Please check your internet connection."
The hook `usePublicData` (`src/hooks/usePublicData.ts`) wraps it with the loading, error and retry states the pages show.

The session itself (who is logged in, name, role, `isVerified`) comes from `authClient.useSession()`.

---

## 9. Marketplace, batch page and ordering

Files: `src/app/batches/*`, `src/components/batch/*`, `src/components/home/*`, `src/hooks/usePublicData.ts`,
`src/lib/batch.ts`, `src/types/batch.ts`.

### Marketplace (`/batches`)

The page shows what `GET /api/batches` answers. The client holds no batch data of its own.

| Control | Query sent to the API | Notes |
| --- | --- | --- |
| Search box | `search` | Looks in the batch title and the crop name. Sent with the "Search" button or Enter |
| Category | `category` | The six categories of the server |
| District | `district` | The 64 districts |
| Sort | `sort` | `price-asc`, `price-desc`, `harvest-asc`. Empty means newest first |
| Page links | `page` | The server sends 9 batches per page together with `total`, `page` and `totalPages` |

**The address is the only place where these values are kept.** `/batches?search=mango&district=Rajshahi&sort=price-asc&page=2`
uses the same names as the API. Because of that:

- reloading the page, or opening the link on another device, shows the same result;
- the back and forward buttons walk through the earlier searches;
- the page links are real links, so a page can be opened in a new tab;
- a new search, filter or sort order starts again from page 1;
- a value the server would reject (an unknown category, `page=abc`) is dropped when the address is read.

One address means one request. Searching for the same words twice does not ask the server again, and an answer that
arrives after the filters changed is thrown away.

States: nine card-shaped skeletons while loading; "No batches match your search" with "Clear filters"; "No batches are
open right now" when the marketplace is empty; "There is no page N" for a page number after the last page; and
"We could not load the batches" with "Try again" when the request fails.

A card shows the photo, crop, category, title, farm / group, district, harvest date, price per kg and the stock that
is left. A batch without stock carries a **Sold out** badge. All cards have the same height. A photo link that no
longer works is replaced by a placeholder, never by the browser's broken image icon.

### Batch page (`/batches/[id]`)

Loaded from `GET /api/batches/:id`: photo, crop and category, title, description, farm / group, operator name, district, harvest
date, price per kg, minimum order, delivery charge, total and available kilograms with a progress bar, and the status.
An ID that does not exist (404) or is not a valid ID (400) shows "Batch not found". Any other failure shows a
"Try again" button.

The order panel next to the batch shows one of four things (`OrderPanel.tsx`):

| Situation | What the panel shows |
| --- | --- |
| The batch cannot be ordered | The reason in large letters: **Sold out**, Dispatched, Delivered, Cancelled, or "Ordering closed" (harvest date has passed, harvest date is not valid, or less than the minimum order is left). No form |
| Visitor | "Log in to order". After the login the visitor is back on the same batch |
| Operator or admin | "Only buyers can place orders". They can browse every batch |
| Buyer | The order form |

### Who can order

Only a buyer account. This is decided by the server: `POST /api/orders` answers 401 without a login and 403 for an
operator or an admin. The panel above only saves those accounts a click on a button that would be refused.

### Order form (`OrderForm.tsx`)

- Fields: quantity in whole kilograms, mobile number, delivery address, delivery district. The phone, address and
  district of the profile are filled in to save typing.
- Checked before sending: the quantity is a whole number, at least the minimum order and at most the stock that is
  left; the phone has the form `01XXXXXXXXX`; the address has 10 to 200 characters; a district is chosen.
- The **estimated cost** (kilograms × price, delivery charge, total) is recalculated while typing. It is only an
  estimate and is labelled as one.
- The request is `POST /api/orders` with `{ batchId, quantityKg, buyerPhone, deliveryAddress, deliveryDistrict }`.
  **No price, total, buyer or status is sent.** The server reads the price from MongoDB, calculates the total, saves
  the order as `pending` / `unpaid` and answers with `gatewayUrl`, the SSLCommerz payment page.
- The browser goes to `gatewayUrl`. After the payment the server sends it to one of the result pages
  ([section 10](#10-payment-result-pages)).
- The client never changes the stock and never marks an order as paid. Both happen on the server after SSLCommerz
  confirmed the payment.

When the server refuses the order, its own message is shown above the button, for example
"Only 2 kg is left in this batch", "This batch is sold out" or "Online payment is not available right now. Please try
again later." Field errors from the server are shown under their fields. After a refusal about the batch, the page
loads the batch again, so the stock on the screen is the stock the server has.

> **Status:** this flow was run in a browser from the form to the result page, for a paid, a failed and a cancelled
> payment, with **a local stand-in for SSLCommerz**. No real SSLCommerz sandbox payment has been made yet, because
> there are no sandbox store credentials. The steps for a real test are in the server README.

---

## 10. Payment result pages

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
badges, and the transaction ID. A saved paid or refund-pending payment also has a **Download invoice** button; the server checks ownership and payment state before generating the PDF.

Other cases:

| Situation | What the page shows |
| --- | --- |
| No `tranId` in the address, or the server answers 404 | "We could not find this order". The server only returns the buyer's own orders, so somebody else's `tranId` ends here too. |
| The login ended while the buyer was paying (401) | "Log in to see your order", with a link that comes back to the same page after login |
| Any other error | "We could not load this order", with "Try again" |

> **Status:** the payment flow on the server is covered by automated tests against a stand-in gateway. No real
> SSLCommerz sandbox payment has been made yet, because there are no sandbox store credentials. The steps for a real
> test are in the server README. The order form that starts a payment is described in
> [section 9](#9-marketplace-batch-page-and-ordering). With a local stand-in for SSLCommerz, the three result pages
> were reached in a browser from that form.

---

## 11. Harvest Assistant and chat history

`/dashboard/assistant` is a chat with the Harvest Assistant. It is open to every logged-in account and linked from
the navbar and the footer. The chat interface follows the saved English/Bangla preference; AI replies and saved batch/crop names are content, not translated UI labels.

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
> The chat page was also run in a browser against that stand-in.
> **No real Gemini answer has been received yet**, because there is no API key. Until the server gets one, this page
> shows the "not available" notice for every question.

---

## 12. UI libraries, styling and components

### Tailwind CSS 4 and DaisyUI 5

Everything is set up in `src/app/globals.css`. There is no `tailwind.config` file.

- `@plugin "daisyui"` with the built-in themes switched off.
- Two themes of our own:
  - `krishihaat` (light, default): cream background, leaf green primary, clay secondary, harvest gold accent.
  - `krishihaat-dark`: selected by the working theme switch. The light theme `krishihaat` is the default. `ThemeToggle` saves the choice as `krishihaat-theme`, and the root layout applies it before drawing the page.
- Components use the DaisyUI colour names (`bg-base-100`, `text-primary`, `badge-success`, ...), never fixed colour
  codes, so both themes work with the same markup.
- Two shared utilities:
  - `container-page`: the same maximum width (80rem) and side padding on every page.
  - `eyebrow`: the small uppercase label above a heading.
- A visible focus outline for keyboard users on every focusable element, and a "Skip to content" link as the first
  focusable element of every page.

### Fonts

Loaded with `next/font/google` in `src/app/layout.tsx`, so they are served from the site itself.

- **Fraunces** for headings (`font-display`, and every `h1` to `h4`).
- **DM Sans** for everything else.
- **Hind Siliguri** (Bengali subset) for Bangla interface text and the taka sign `৳`; weights 400, 500, 600 and 700 are loaded. It is not preloaded. Bangla mode removes letter spacing and gives headings a taller line height.

### Motion

- `FadeIn` (`components/shared/FadeIn.tsx`) fades a block up once when it scrolls into view. The home and about
  pages use it for their sections.
- Chat messages slide in. The chat is wrapped in `<MotionConfig reducedMotion="user">`.
- `globals.css` also switches CSS animations and transitions off for people who ask their device for reduced motion.

### Sonner

One `<Toaster position="top-right" richColors closeButton />` in the root layout. Every notification is a toast.
The app never uses the browser's `alert()`.

Sonner's green and red toast text measured about 4.3 : 1 on its tinted background, a little below WCAG AA.
The layout passes the same two hues slightly darker (`--success-text`, `--error-text`) so both pass 4.5 : 1.

### Lucide React

All icons. Decorative icons carry `aria-hidden="true"`, and a button that shows only an icon has an `aria-label`.

### Recharts

Three bar charts: the operator's best-selling batches (`SalesByBatchChart`), and the admin's revenue by crop
category (`RevenueByCategoryChart`) and batches by status (`BatchStatusChart`). They are client components, drawn
with the theme colours from `src/lib/chart.ts`, and they receive their numbers ready-made from the API. Each chart
has a short name for screen readers and the same numbers as a table or list below it.

### Reused components

| Component | Used for |
| --- | --- |
| `shared/Logo` | The KrishiHaat mark, an original inline SVG |
| `shared/StatusBadge` | `OrderStatusBadge` and `PaymentStatusBadge`: one label and colour per status, the same on every page |
| `shared/FadeIn` | Scroll animation |
| `shared/Navbar`, `shared/Footer` | On every page, from the root layout |
| `shared/LanguageToggle`, `shared/ThemeToggle` | Persisted English/Bangla and light/dark controls in the navbar |
| `shared/SkipLink` | Keyboard link to the page content |
| `shared/InvoiceButton` | Authenticated download of the server-generated invoice |
| `shared/SectionHeading` | Small label, heading and intro text of a section on the home and about pages |
| `shared/EmptyState` | "Nothing to show" with an icon and an optional button |
| `shared/ErrorState` | "Could not load" with a "Try again" button |
| `shared/FlashToast` | Shows the toast saved before a page load (login, logout) |
| `batch/BatchCard`, `batch/BatchGrid` | The batch cards of the home page and the marketplace, and their loading skeleton |
| `batch/BatchImage` | A batch photo with a placeholder for a missing or broken link |
| `batch/BatchStatusBadge` | "Open for pre-order", or the reason a batch cannot be ordered: Sold out, Ordering closed, Dispatched, Delivered, Cancelled |
| `batch/Pagination` | Page links of the marketplace |
| `auth/FormField` | Label, input, hint and error message of a form field |
| `dashboard/RoleGuard` | Role check around a dashboard page |
| `dashboard/AccountOverview` | The account card on each overview page, with the link to the profile page |
| `dashboard/DashboardNav` | The dashboard menu of the logged-in role |
| `dashboard/PageHeading` | Small label, `h1` and intro text of a dashboard page |
| `dashboard/StatCard` | One number with its label and icon, and the skeleton for a row of them |
| `dashboard/ListSkeleton` | Grey rows while a list is loading |
| `dashboard/PaymentsTable` | The payment table of the buyer and of the admin (the admin's has the buyer and operator columns) |
| `shared/ConfirmModal` | The dialog that asks before a delete, a status change or removing a verification. It replaces the browser's `confirm()` |
| `shared/UserAvatar` | Profile photo, or the first letter of the name when there is none or it does not load |

Helpers in `src/lib/format.ts`: `formatTaka(2350)` gives `৳2,350`, `formatKg(1500)` gives `1,500 kg` (or `1,500 কেজি`), and `formatDate` prints the Bangladesh date in the selected interface language ("Date not available" / "তারিখ পাওয়া যায়নি" for a date that cannot be read).

### Footer contact details and social links (`src/lib/site.ts`)

```ts
export const SITE: SiteInfo = {
  contactEmail: "",
  contactPhone: "",
  contactAddress: "",
  facebookUrl: "",
  xUrl: "",
  youtubeUrl: "",
};
```

All six values are empty in the repository, because the project has no real contact address or social page yet.
An empty value is not shown: with all of them empty the footer has no "Contact" block and no social icons, instead of
a made-up phone number or a link that leads nowhere. Write the real values here and they appear in the footer
(email and phone as `mailto:` and `tel:` links, social pages opening in a new tab).

### Images

- `public/images/hero-mangoes.jpg`, the photo on the home page, is a free-to-use photo from Pexels
  (photo ID 12303098). It is shown with `next/image`.
- The batch photos are links saved with each batch in the database. They can point to any website, so they are shown
  with a normal `<img>` (`BatchImage.tsx`) that loads lazily and falls back to a placeholder.
- The logo, the "page not found" drawing and the social icons are inline SVG written for this project.

---

## 13. Responsive design

The layouts are written for a phone first and widen at the standard Tailwind breakpoints:
`sm` 640px, `md` 768px, `lg` 1024px.

| Part | Phone | Wider screens |
| --- | --- | --- |
| Page width (`container-page`) | 1rem side padding | 1.5rem from `sm`, 2rem from `lg`, never wider than 80rem |
| Navbar | Logo, Bangla/English and light/dark controls, and a menu button. The menu holds page links, account and role, and login/logout | From `lg`: links in a row, account name, role badge and controls on the right |
| Footer | One column | Two columns from `sm`, a row of columns from `lg` |
| Home page hero | Text above the photo | From `lg`: text and photo side by side |
| Batch cards (home, marketplace) | One column | Two columns from `sm`, three from `lg` |
| Marketplace filters | Stacked | Two columns from `md`, one row from `lg` |
| Batch page | Photo, then the order panel, then the description and details | From `lg`: order panel in a column on the right that stays in view while scrolling |
| Login and register | Logo above a single form column | From `lg`: a dark panel with the logo and three selling points on the left, the form on the right |
| Register form | Account type cards, phone and district stacked | From `sm`: two columns |
| Account overview | One column | Two columns from `sm`, three from `lg` |
| Dashboard menu | One row above the page that scrolls sideways when the links do not fit | From `lg`: a column on the left that stays in view |
| Number cards | One per row | Two per row from `sm`, four from `xl` |
| Order cards | Small photo beside the title, details in one column | Details in two columns from `sm`, three from `xl` |
| Batch and crop forms | One column | Two columns from `sm` |
| Tables (payments, users, crops, batches, orders of a batch) | The table keeps its columns and scrolls sideways inside its own frame. The page itself does not move | Fits without scrolling on a desktop |
| Charts | Full width, one below the other | Admin charts side by side from `xl` |
| Confirm dialog | A sheet at the bottom of the screen | From `sm`: a box in the middle |
| Harvest Assistant | Intro text and keyboard hint hidden so the chat and its input fit on one screen. Message area 46% of the screen height, bubbles up to 85% wide. | From `sm`: intro and hint shown, message area 56% of the screen height, bubbles up to 75% wide |
| Payment result | One card, order details in one column | Details in two columns from `sm` |

Long values that could push a page sideways are allowed to wrap: the transaction ID breaks anywhere, and names,
emails, batch descriptions and chat text break inside words.

> **Status:** measured on the final production build with headless Chromium at 390 × 844, 820 × 1180 and 1440 × 900. The final Phase 8 navbar suite passed 80/80 cases across English/Bangla, guest/buyer/operator/admin and widths 320–1440 px. The dashboard suite passed 131/131 layout/contrast checks after correcting the mobile toaster width. Real phones and other browsers (Safari, Firefox) have not been tried.
>
> **A known compromise:** on a phone the wide tables are scrolled sideways with a finger inside their frame. The
> frame can be reached with the keyboard and has a name for screen readers. The tables were not rebuilt as cards
> for small screens.

---

## 14. Lint, typecheck and production build

```bash
npm run lint        # ESLint
npx tsc --noEmit    # TypeScript
npm run build       # production build
```

Final verification: `npm run lint`, `npx tsc --noEmit` and `npm run build` all exited successfully. The production build ends with this route table:

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /batches
├   /batches/[id]
│ └ ◐ /batches/[id]
├ ○ /dashboard
├ ○ /dashboard/admin
├ ○ /dashboard/admin/batches
├ ○ /dashboard/admin/crops
├ ○ /dashboard/admin/transactions
├ ○ /dashboard/admin/users
├ ○ /dashboard/assistant
├ ○ /dashboard/operator
├ ○ /dashboard/operator/add-batch
├ ○ /dashboard/operator/my-batches
├   /dashboard/operator/my-batches/[id]
│ └ ◐ /dashboard/operator/my-batches/[id]
├ ○ /dashboard/profile
├ ○ /dashboard/user
├ ○ /dashboard/user/orders
├ ○ /dashboard/user/payments
├ ○ /icon.svg
├ ○ /login
├ ○ /payment/cancel
├ ○ /payment/fail
├ ○ /payment/success
└ ○ /register

ƒ Proxy (Middleware)

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content
```

(The real output also has a "Revalidate" and an "Expire" column, left out here.)

The pages are static shells. Batches and everything personal are loaded in the browser from the API.

To try the production build locally:

```bash
npm run build
npm start           # http://localhost:3000
```

There is no client test runner in this repository. The final browser checks described in [section 1](#1-what-exists-today-and-what-is-verified) were run from scripts outside the repository against the production build.

---

## 15. Troubleshooting

| Problem | Likely cause and fix |
| --- | --- |
| The home page says "We could not load the latest batches", the marketplace says "We could not load the batches" | The Express server is not running, or `SERVER_URL` points to the wrong address. Start the server, check `SERVER_URL` in `.env.local`, then restart `npm run dev`. |
| `SERVER_URL` was changed but nothing happened | It is read when the dev server starts and when the app is built. Restart or rebuild. |
| Login or registration fails with "Invalid origin" | The address in the browser is not listed in the server's `CLIENT_URL`. Add it there (several addresses can be separated by commas) and restart the server. |
| Login works, but every dashboard page returns to `/login` | The session cookie is not being kept. Use the same address for the whole visit (do not mix `localhost` and `127.0.0.1`), and check in the browser's developer tools that the cookie was stored. |
| Through a tunnel or cloud preview the dev site does not load or react properly | In development Next.js blocks requests for its dev assets from hostnames it does not know. Add the hostname to `ALLOWED_DEV_ORIGINS` and restart `npm run dev`. |
| "Too many attempts. Please wait a few seconds and try again." | The server limits sign-in and sign-up attempts when it runs in production mode. Wait about ten seconds. |
| "Google login is not available right now" | The server has no Google OAuth credentials. See the server README. |
| An operator sees "waiting for admin verification" | Expected for a new operator. An admin has to verify the account. |
| The marketplace says "No batches are open right now" | The database has no open batch. Run `npm run seed` in the server project, or create a batch as a verified operator through the API. |
| The batch page shows "Only buyers can place orders" | The account is an operator or an admin. Orders are placed from a buyer account. |
| "Place order and pay" answers "Online payment is not available right now. Please try again later." | The server has no SSLCommerz credentials. See the server README. |
| After a correct login the login page is shown again | Seen once during development, when the login used a navigation inside the Next.js router. Login now loads the page again ([section 7](#7-authentication-and-protected-routes)). If it comes back, check that `LoginForm` still uses `window.location.replace`. |
| The footer has no contact details or social icons | `src/lib/site.ts` is empty. Fill in the real values. |
| "You do not have access to that page" | The page belongs to another role. The account is sent to its own dashboard. |
| The assistant always answers "The assistant is not available" | The server has no working `GEMINI_API_KEY`. Nothing can be fixed in the client. |
| The assistant answers "The assistant needs a short break" | The Gemini quota is used up. Try again later. |
| A payment page says "We could not find this order" | The address has no `tranId`, the `tranId` is wrong, or the order belongs to another account. |
| A payment page says "Payment not confirmed yet" after paying | The server has not received a verified payment for this order yet. Press "Check again". On a deployed site, check that the server's `SERVER_URL` is its public address so SSLCommerz can reach it. |
| After a payment the browser opens the wrong site | The server builds that address from its `CLIENT_URL`. Fix it in the server's `.env`. |
| The assistant chat disappeared | It lives in `sessionStorage`: it ends with the tab, with "Clear chat" and with logout. |
| `npm run build` fails with a `useSearchParams` / Suspense message | A component that reads the URL must be rendered inside `<Suspense>`, like `Navbar`, `BatchBrowser`, `LoginForm` and `PaymentResult`. |

---

## 16. Deployment

**The client is not deployed yet.** There is no live link, and nothing below has been run on a real host. These are
the settings the code needs.

**What the host must provide**

- It must run the Next.js server (`npm run build`, then `npm start`). A static export is not enough: the `/api`
  rewrite and `src/proxy.ts` both need the Next.js server.
- Node.js 20.9 or newer (declared in `package.json`).

**Settings**

| Setting | Value |
| --- | --- |
| Install command | `npm install` |
| Build command | `npm run build` |
| Start command | `npm start` |
| Environment variable | `SERVER_URL` = public `https` address of the deployed API, set **before** the build |
| Environment variable | `API_PROXY_SHARED_SECRET` = server-side secret shared with Render; configure in Vercel Production (and Preview only when it targets a matching protected API) |

`ALLOWED_DEV_ORIGINS` is for development only and is not needed on a host. Enable Vercel System Environment Variables so `VERCEL_ENV` is available to `src/proxy.ts`. If it is unavailable, the Proxy does not trust forwarded IP headers and the API safely falls back to the Render socket address for rate limiting.

**On the server side** (details in the server README)

- `CLIENT_URL` must be the public address of this site. The server uses it for the allowed login origins, for the
  Google callback address and for the redirect back to the payment result pages.
- For Google login, the authorized redirect URI in Google Cloud Console is
  `<address of this site>/api/auth/callback/google`.

**Order**

1. Deploy the API and note its address.
2. Set `SERVER_URL` and `API_PROXY_SHARED_SECRET` in Vercel; set the identical proxy secret in Render, then deploy the client.
3. Put the client's address into the server's `CLIENT_URL` and restart the server.

**After deploying, check**

- The home page shows the latest batches, and `/batches` lists them.
- Log in as a buyer and place an order: the browser opens the SSLCommerz page and comes back to a result page.
- Register, log in, reload a dashboard page: the user stays logged in.
- Open `/dashboard/user` in a private window: it goes to the login page and comes back after login.
- Reload every route in [section 6](#6-pages-and-routes) directly from the address bar: no 404.

---

## 17. Security notes

- No secret is stored in this repository or in the browser bundle. `.env.local` is ignored by git.
- The session cookie is HttpOnly. The JWT is held in memory only and lives 15 minutes.
- Everything the client checks (form rules, role guards, the `?redirect=` path) is repeated or decided by the server.
  The client never sends a role, an owner or a price that the server trusts.
- AI answers and database values are rendered as text, not interpreted as HTML. The only `dangerouslySetInnerHTML` use is a fixed, developer-written early preference script in `src/app/layout.tsx`; it contains no user, API, database or secret values and sets the saved theme and language before paint.
- The payment pages never trust the address they were opened with. They show what the server has saved.
- The order form sends the batch, the quantity and the delivery details only. The total on the screen is an estimate.
  The server calculates the amount, and only the server changes stock or marks an order as paid.
- Hiding the order form from operators and admins is a convenience. The server refuses their orders with 403.
- The dashboard menu and the role guards are a convenience too. Every dashboard request carries the JWT, and the
  server decides from the account in the database: a buyer gets only their own orders and payments, an operator only
  their own batches and the orders of those batches, and the admin routes answer 403 to everybody else.
- The dashboards never send an owner, a role or a verification for the server to trust. The profile form cannot
  change the email, the role or the verification, and the server refuses those keys.
- The operator's email is not part of the public batch answers or of a buyer's orders and payments.
- Nothing is deleted or cancelled on one click: destructive actions ask first in a dialog.
- Links to social pages open with `rel="noopener noreferrer"`.

---

## 18. PDF invoices

The buyer's order cards and the payment-success page offer **Download invoice** only when the order has a verified `VALID` payment (`paymentStatus` is `paid` or `refund_pending`). The button calls the protected Express route `GET /api/orders/my/:tranId/invoice` with the in-memory JWT and saves the PDF returned by the server. A plain link is not used because it would not attach that token.

The server finds the order using the email in the verified token, requires a matching `VALID` payment, builds a one-page PDF from the saved order and payment fields, and responds with `Cache-Control: private, no-store`. It does not use a price, total, buyer or payment result supplied by the browser. A `refund_pending` invoice says the payment was received and the refund has not been sent; it never claims that a refund was processed. The server embeds Hind Siliguri fonts from `server/assets/fonts/` so Bangla buyer and address text is printable. The invoice itself is English-only.

**Verification:** 14 browser checks covered the order cards, payment result, file names, private ownership and failure handling. A separate PDF text check compared two downloaded invoices against the API order/payment data (2/2 matched). These used seeded verified payment records; no real SSLCommerz transaction has been made.

## 19. Language and theme preferences

The navbar controls switch the visible interface between English and Bangla and between light and dark themes. Language is stored in `localStorage` as `krishihaat-language`, and the root `<html lang>` follows it. The early, fixed preference script applies saved `lang` and `data-theme` before the page is drawn; the switches still work for the visit if browser storage is blocked. Theme values are `krishihaat` and `krishihaat-dark`, saved under `krishihaat-theme`. Sonner toasts use the selected theme.

Public pages, authentication forms, marketplace/order/payment screens, dashboard pages, status labels and the assistant UI use the dictionaries in `src/locales/en/` and `src/locales/bn/`. API status values remain English internally and are mapped for display. Database content (batch titles, crop names, farm names, seasons and descriptions), page metadata titles, PDF invoices and server/BetterAuth error messages remain English. Digits remain Latin (0–9). A Bangla user can briefly see the server-rendered English text before client hydration; already displayed validation/API messages keep their language until the next validation or request.

**Verification:** 17 browser checks passed for switching, navigation, reload persistence, `lang` attributes and the early preference script. The 53-route snapshots were captured in both languages. The 80-case navbar check passed at widths from 320 to 1440 px. Contrast was measured across both themes/languages at 390 and 1440 px; no text fell below WCAG AA in the measured views.

## 20. Submission readiness and known limits

The production client is deployed at https://krishi-haat-client.vercel.app and the API is live at https://krishihaat-api.onrender.com. The API health endpoint and the Vercel `/api/health` proxy both return `success: true` with the database connected. The Render service uses `npm ci --include=dev && npm run build && npm prune --omit=dev`, `npm start` and `/api/health`; the server reads the host-provided `PORT` and binds to `0.0.0.0` in production.

Known limitations and outstanding checks: no real SSLCommerz sandbox payment, Gemini answer or Google OAuth sign-in has been verified. The production Atlas connection and Vercel-to-Render health proxy are verified, but the database currently contains no user, crop, order, payment or batch records. The AI has no per-user rate limit; refunds are recorded but must be sent manually; footer contact/social fields stay empty until real values are supplied in `src/lib/site.ts`; mobile data tables scroll horizontally inside their own named frames; screen readers and real phones have not been tested. The PDF, language switch and theme switch are optional differentiators. The official assignment does not prescribe an exact number of README headings; the numbered sections here are for navigation.

Before final submission, add deployment screenshots; obtain and configure SSLCommerz sandbox credentials; verify a real sandbox success, failure and cancellation callback; make one real Gemini request if a valid key is available; and test Google OAuth only if it is part of the required rubric. `CLIENT_URL`, `SERVER_URL` and the Vercel-to-Render health proxy are configured and verified. Never run the demo seed in production or publish secrets.
