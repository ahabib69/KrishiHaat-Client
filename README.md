# KrishiHaat Client

Next.js (App Router) frontend for **KrishiHaat**, a farm-to-home harvest pre-order platform.

> Assignment ID: Assignment-10_CAT_0008. The complete README (features, screenshots, credentials, deployment) is written in Phase 8.

## Tech

Next.js 16 (App Router, TypeScript), Tailwind CSS 4, DaisyUI 5, Motion, Sonner, Lucide React.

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
