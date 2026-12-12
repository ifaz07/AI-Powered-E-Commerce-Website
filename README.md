# OneCart

OneCart is a MERN e-commerce app (MongoDB, Express, React, Node) for clothing and accessories for men, women and kids. It is a learning project built with production-style practices.

It has three browser apps and one API:

- `frontend/` the storefront for customers
- `admin/` the admin console for the OneCart team
- `merchant/` the merchant studio, where a seller manages their own pieces and orders
- `backend/` the Express API they all talk to

## Status

Storefront, working now:
- Home page with a full-width hero, a spotlight section, category tiles and a newsletter form.
- Collections page with category chips and a search chip. It shows an empty state, because there is no product API yet.
- My account page (`/profile`, logged-in only) with personal details and change-password forms (checked in the browser, not saved yet), logout, and empty Orders and Saved items tabs.
- Contact page with an inquiry form (checked in the browser, not sent yet) and contact details, delivery areas and FAQ answers that show "To be added" until the owner fills them in.
- Shopping bag (`/cart`) with quantity controls, save for later, an order summary and a bag count in the menu. It is kept in the browser until the cart API exists; there is nothing to add to it until products exist.
- Checkout (`/checkout`, logged-in only) with a delivery form and a choice of two payment methods: online payment (SSLCommerz) or cash on delivery. It checks the form in the browser and says honestly that no order is placed yet.
- Concierge, a floating button at the bottom left that opens a small panel. You can type or speak (the browser's own speech recognition) to jump to a page, and it can read replies aloud (off by default). It does not answer questions yet and says so.
- Merchants page with an application form (not connected to the backend yet) and an empty merchant directory.
- About page with an intro, principles, how it works and a short story section.
- Registration and login with email and password, and Google sign-in.
- Logged-in session kept in an httpOnly cookie, with a menu that shows the user's name and Logout.
- Smooth page transitions. The menu and footer stay put and only the page fades in.

Admin console (`admin/`): sign-in plus six pages (Overview, Merchants, Applications, Orders & Dispatches, Customers, Settings). They show real zeros and empty states until the merchant, order, customer and settings APIs exist. Lists filter, sort and page in the browser and export to CSV.

Merchant studio (`merchant/`): sign-in plus four pages. Every number is worked out from the lists, and the lists are empty until the product and order APIs exist.
- Overview: sales chart, change against the previous period, open orders, live and low stock, recent orders and top-selling pieces.
- Collection: the merchant's own pieces with total and per-size stock, status and category filters, search and stock value.
- Add product (the product studio): add up to 5 products at once, with up to 5 photos each. Sizes and measurements are written by the merchant (an M can be 34 inches for one maker and 32 for another). They are shared by default, and a product that measures differently can have its own. The form is checked in the browser and says honestly that nothing is saved.
- Orders: stage tabs with counts, search and a CSV manifest export.

Not built yet:
- A product API and product pages, and the merchant, order, customer and settings APIs behind the admin and merchant apps.
- Placing orders and taking payments (checkout is the screen only), and image uploads.
- Roles on users. Today any signed-in account can open the admin console and the merchant studio, so they must not show real data until an admin and merchant role and ownership checks exist.
- Saving of contact inquiries, and the newsletter backend.

## Tech stack

- Backend: Express 5, Mongoose 9, JWT in an httpOnly cookie, bcrypt, helmet, express-rate-limit, `firebase-admin` (verifies Google sign-in tokens).
- Frontend, admin and merchant: React 19, Vite, Tailwind CSS v4, react-router-dom v7, react-icons. The storefront also uses Firebase (Google sign-in only).
- Design: "Editorial Noir" (EB Garamond headlines, Hanken Grotesk body, warm brown accent). Colors, fonts and text sizes are theme tokens in each app's `src/index.css`.

## Project layout

```
backend/    Express API: config/, controller/, model/, routes/, middleware/
frontend/   Storefront (React)
admin/      Admin console (React), separate from the storefront
merchant/   Merchant studio (React), separate from both
```

Each app's `src/` has the same folders:
- `pages/` one file per route
- `components/` shared UI, with a folder per page for sections used only there
- `context/` and `hooks/` global state, such as the logged-in user
- `services/` one file per backend resource
- `config/` app setup and page words: `api.js` is the only file that calls `fetch`
- `utils/` plain helpers (admin and merchant), such as the stats that every headline number comes from
- `assets/` small optimized images

Data flows one way: component, then hook, then context, then service, then `request()` in `config/api.js`, then the backend.

## Setup

You need Node.js and a MongoDB database (for example MongoDB Atlas). Google sign-in also needs a Firebase project.

1. Install packages in each folder you want to run:
   ```
   cd backend && npm install
   cd ../frontend && npm install
   cd ../admin && npm install
   cd ../merchant && npm install
   ```
2. Copy each `.env.example` to `.env` in the same folder, then fill in the values. The `.env` files are never committed.
3. Start the backend: `cd backend && npm run dev` (port 8000)
4. Start an app with `npm run dev` inside its folder: `frontend/` on port 5173, `admin/` on 5174, `merchant/` on 5175.

Environment variable names:
- `backend/.env`: `PORT`, `MONGODB_URL`, `JWT_SECRET`, `FIREBASE_PROJECT_ID`, `CLOUDINARY_URL` (for image uploads later), `FRONTEND_URL`, `ADMIN_URL`, `MERCHANT_URL` (the browser addresses allowed to call the API; in development the three local ports are allowed when these are empty, but if you set any of them, set all three), `TRUST_PROXY` (only behind a reverse proxy)
- `frontend/.env`: `VITE_API_URL` and the `VITE_FIREBASE_*` settings
- `admin/.env` and `merchant/.env`: `VITE_API_URL`, and `VITE_SKIP_LOGIN`

Only put public values in `VITE_` variables, because they end up in the browser bundle. `VITE_SKIP_LOGIN=true` opens the admin console or merchant studio without signing in. It only works in `npm run dev` and is ignored in a production build, but never set it in a hosting dashboard.

## API

Auth endpoints, all under `/api/auth`:
- `POST /registration` create an account
- `POST /login` log in with email and password
- `POST /google` log in with a Google (Firebase) ID token
- `POST /logout` log out
- `GET /me` return the current user (needs login)

Responses use `{ message }` for errors and `{ message, data }` for success. The password hash is never returned.

## Checks before you finish a change

In each app you changed (`frontend/`, `admin/`, `merchant/`), run `npm run lint` and `npm run build`. Both must pass with zero errors. For backend changes, start the server and confirm it connects to MongoDB.

Keep this README up to date: when a change adds a feature, a page, a folder, a script or an environment variable, update it in the same change.

## Deploying

- Set `NODE_ENV=production` on the server. This turns on secure cookies and hides error details.
- Set `FRONTEND_URL` and `ADMIN_URL` (both are required) and `MERCHANT_URL` (if the studio is deployed) to the exact addresses of the apps.
- The login cookie works best when the apps and the API are subdomains of one domain (for example `shop.`, `admin.`, `merchant.` and `api.`). If they are on different domains, cookies need `sameSite: "none"` with `secure: true`, and some browsers still block them.
- Set `VITE_API_URL` (and the `VITE_FIREBASE_*` values for the storefront) at build time. There is no localhost fallback in production.
- Each app is a single-page app, so its host must send every unknown path to `index.html`. Otherwise refreshing `/login` returns a 404.
- Do not set `VITE_SKIP_LOGIN` in production.
