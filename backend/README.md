# Backend (CustomCrafter)

## Setup Clerk
1. Create a Clerk account and get your **Secret Key**.
2. Copy `.env.example` to `.env` and set `CLERK_SECRET_KEY` and `MONGO_URI`.

## Install
cd backend
npm install

## Run
npm start

## Notes
- The contact endpoint (`POST /api/contact`) is now protected and requires an Authorization header:
  `Authorization: Bearer <sessionToken>` obtained from Clerk (client-side `clerk.getToken()`).
- The backend now uses `@clerk/express` middleware to attach auth state to requests and protect routes. Ensure `CLERK_SECRET_KEY` is set in `backend/.env`.

Note: This project uses Node's built-in `fetch` (available in Node 18+). If you run an older Node version, either upgrade to Node 18+ or install a fetch polyfill (for example, `node-fetch`) and set `global.fetch = require('node-fetch')` before running the server.

Please run the following locally to apply and verify updates:
1) cd backend
2) npm install
3) npm audit

If you'd like, I can remove the old custom middleware file or add automated tests around authentication.
