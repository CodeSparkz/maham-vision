# Maham's Vision — Full-Stack Website

A full-stack agency site: React (Vite + Tailwind + Framer Motion) frontend,
Node/Express + MongoDB backend, multi-step project estimator with live pricing,
public reviews page, and a protected admin dashboard.

```
maham-vision/
├── frontend/   React app (Vite)
└── backend/    Express API + MongoDB models
```

## 1. Prerequisites

- Node.js 18+ and npm
- A MongoDB database — either:
  - Local: install MongoDB Community Server and run `mongod`, or
  - Free cloud option: create a free cluster at mongodb.com/atlas and copy its connection string

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — your local or Atlas connection string
- `JWT_SECRET` — any long random string (e.g. run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- `ADMIN_EMAIL` — the email you'll log into `/admin` with
- `ADMIN_PASSWORD_HASH` — generate with:
  ```bash
  node scripts/hashPassword.js "your-strong-password"
  ```
  paste the printed hash into `.env`

Start the API:
```bash
npm run dev
```
It runs on `http://localhost:5000`. Visit `http://localhost:5000/api/health` — you should see `{"status":"ok"}`.

## 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```
Visit `http://localhost:5173`. The Vite dev server proxies `/api/*` to the backend automatically (see `vite.config.js`), so no extra config is needed in development.

## 4. Try it out

1. Go to **Estimator**, pick services, adjust add-ons/sliders, submit a quote.
2. Go to **Reviews**, click **Leave a review** — it's saved as unapproved.
3. Go to `/admin/login`, sign in with the admin email/password you set, and:
   - See the quote in the **Quote requests** table, change its status.
   - Approve the review under **Review moderation** — it now appears on the public Reviews page.

## 5. Project structure highlights

**Frontend**
- `src/lib/pricing.js` — shared pricing model (services, add-ons, per-page/per-screen rates) used for the live counter
- `src/pages/Estimator.jsx` — the 4-step flow with Framer Motion slide transitions
- `src/components/estimator/PriceSummary.jsx` — the animated live price counter
- `src/pages/Reviews.jsx` + `src/components/reviews/` — testimonials feed and "Leave a review" modal
- `src/pages/AdminDashboard.jsx` — quotes table + review moderation

**Backend**
- `config/pricing.js` — server-side mirror of the pricing model; the total is always recalculated here, never trusted from the client
- `models/Quote.js`, `models/Review.js` — Mongoose schemas
- `middleware/auth.js` — JWT check that protects all `/admin`-only routes
- `routes/` + `controllers/` — REST endpoints (see table below)

## 6. API reference

| Method | Route                | Auth  | Purpose                        |
|--------|-----------------------|-------|---------------------------------|
| POST   | `/api/quotes`         | Public | Submit a quote request          |
| GET    | `/api/quotes`         | Admin  | List all quote requests         |
| PATCH  | `/api/quotes/:id`     | Admin  | Update a quote's status         |
| GET    | `/api/reviews`        | Public | List approved reviews           |
| POST   | `/api/reviews`        | Public | Submit a review (unapproved)    |
| GET    | `/api/reviews/all`    | Admin  | List every review               |
| PATCH  | `/api/reviews/:id`    | Admin  | Approve/hide a review           |
| DELETE | `/api/reviews/:id`    | Admin  | Delete a review                 |
| POST   | `/api/auth/login`     | Public | Admin login → returns JWT       |

## 7. Where to go next

- **Design system page**: `src/pages/Home.jsx` lists services — add a dedicated `/services/:id` page per service.
- **Payments**: hook Stripe into the estimator's final step if you want deposits collected on submission.
- **Email notifications**: add a `nodemailer` call in `quoteController.js`/`reviewController.js` to notify Maham on new submissions.
- **Deploy**: frontend to Vercel/Netlify (`npm run build` → `dist/`), backend to Render/Railway, database on MongoDB Atlas. Set `CLIENT_ORIGIN` on the backend and the frontend's API base URL to the deployed backend's URL.
