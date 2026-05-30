Clerk integration notes

1. Add your Clerk publishable key:
   - Copy `.env.example` → `.env` and set `VITE_CLERK_PUBLISHABLE_KEY=pk_...`
2. Install frontend deps:
   - cd frontend
   - npm install
3. Start dev server:
   - npm run dev
4. The `contact.html` page requires sign-in and will redirect to `login.html` if not authenticated.

If you want the backend to verify tokens (recommended), set `CLERK_SECRET_KEY` in `backend/.env` and run `npm install` in the backend folder.