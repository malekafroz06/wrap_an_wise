# Wrap an Wise — MERN Auth (Login / Signup)

This is a MERN-stack (MongoDB, Express, React, Node) implementation of your uploaded
login/signup theme. It's a full working auth system, not just the static design:
real signup, real login, passwords hashed with bcrypt, sessions via JWT.

## Project structure
```
wrap-an-wise-mern/
  backend/     Express API + MongoDB (Mongoose) + JWT auth
  frontend/    React (Vite) + Tailwind, matching your uploaded theme exactly
```

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — your MongoDB connection string. For local dev, install MongoDB
  Community Edition and use `mongodb://127.0.0.1:27017/wrap_an_wise`. For a free
  hosted option, use MongoDB Atlas and paste its connection string here instead.
- `JWT_SECRET` — any long random string (e.g. generate one with
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).

Run it:
```bash
npm run dev
```
The API starts on `http://localhost:5000`.

### API endpoints
| Method | Route              | Body                                              | Description                     |
|--------|--------------------|----------------------------------------------------|----------------------------------|
| POST   | /api/auth/register | `{ firstName, lastName, email, password }`        | Creates a new account, returns JWT |
| POST   | /api/auth/login    | `{ email, password }`                              | Logs in, returns JWT             |
| GET    | /api/auth/me        | — (send `Authorization: Bearer <token>` header)    | Returns the logged-in user       |

## 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Opens on `http://localhost:5173`. Make sure the backend is running first.

## How it matches your theme
- Same color tokens, fonts (EB Garamond + Hanken Grotesk), spacing scale, and
  border radius values as your uploaded HTML — copied directly into
  `frontend/tailwind.config.js`.
- Same split-screen layout: form on the left, image + quote card on the right,
  with the same clip-path effect and fade-in/out toggle animation between
  Login and Signup (now done with React state instead of vanilla JS).
- The Google/Apple buttons are included visually but are not wired to real
  OAuth yet — that requires setting up Google/Apple developer credentials,
  which I can help with separately if you want real social login.

## What happens on signup/login
1. User fills the form → React sends the data to the backend.
2. Backend validates it, hashes the password (signup) or checks it (login).
3. Backend returns a JWT + user info.
4. Frontend stores this in `localStorage` and redirects to `/dashboard`.
5. `/dashboard` is a protected route — if there's no valid session, it
   redirects back to the login page.

## Next steps you may want
- Connect the WhatsApp/Razorpay ordering flow we discussed earlier into this
  same React app (a Products page, cart, checkout).
- Add "forgot password" (currently just a placeholder link).
- Deploy backend (Render/Railway) + frontend (Vercel/Netlify) + database
  (MongoDB Atlas free tier) — all have free tiers suitable for your current
  scale.
