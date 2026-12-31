# 🛍️ Black Cats - Frontend

A marketplace for second-hand items. Sellers list products, buyers order and pay for them with Stripe, and an admin looks after sellers, buyers and reported listings. Built with **React 18**, **React Router**, **React Query** and **Tailwind CSS**, on top of a REST API I also built (TypeScript, Express, MongoDB).

**Backend repository:** [blackcats-backend](https://github.com/MuntasirAbid/blackcats-backend)

## 🌐 Try it

Sign in with any of these accounts to see each role (they come from the backend's seed, `npm run seed`):

| Role | Email | Password | What you will see |
| ---- | ----- | -------- | ----------------- |
| Buyer | `buyer.demo@example.com` | `Demo@12345` | Cart, placing orders, paying from My orders |
| Seller | `seller.demo@example.com` | `Demo@12345` | Add and advertise products, see who ordered |
| Admin | `admin.demo@example.com` | `Demo@12345` | Verify or remove sellers and buyers, reported listings |

To try a payment, use the Stripe test card `4242 4242 4242 4242` with any future date and CVC.

## 📸 Screenshots

### Storefront

| Home | Listings with filters |
| ---- | --------------------- |
| ![Home](docs/readme/01-home.jpg) | ![Listings with filters](docs/readme/02-category-books.jpg) |

| Product page | Placing an order |
| ------------ | ---------------- |
| ![Product page](docs/readme/03-product-details.jpg) | ![Placing an order](docs/readme/04-order-modal.jpg) |

### Accounts

| Log in | Sign up |
| ------ | ------- |
| ![Log in](docs/readme/06-login.jpg) | ![Sign up](docs/readme/07-register.jpg) |

### Buyer

| Cart, grouped by seller | My orders |
| ----------------------- | --------- |
| ![Cart, grouped by seller](docs/readme/05-cart.jpg) | ![My orders](docs/readme/10-buyer-my-orders.jpg) |

### Seller

| Add a product | My products | My buyers |
| ------------- | ----------- | --------- |
| ![Add a product](docs/readme/11-seller-add-product.jpg) | ![My products](docs/readme/12-seller-my-products.jpg) | ![My buyers](docs/readme/13-seller-my-buyers.jpg) |

### Admin

| All sellers | All buyers | Reported items |
| ----------- | ---------- | -------------- |
| ![All sellers](docs/readme/14-admin-all-sellers.jpg) | ![All buyers](docs/readme/15-admin-all-buyers.jpg) | ![Reported items](docs/readme/16-admin-reported-items.jpg) |

### On phones

| Home | Product | Cart | My orders |
| ---- | ------- | ---- | --------- |
| ![Home](docs/readme/m-01-home.jpg) | ![Product](docs/readme/m-03-product-details.jpg) | ![Cart](docs/readme/m-05-cart.jpg) | ![My orders](docs/readme/m-10-buyer-my-orders.jpg) |

These show the top of each page. All 17 full pages, at desktop and phone size, are in [`docs/screenshots`](docs/screenshots).

## 🚀 Features

### Everyone
- Home page with a two-slide hero, shop by category and featured listings
- Search and filter listings by category, price, location and verified sellers, with sorting and paging
- Product page with seller details, a verified-seller badge and more from the same seller
- Email and password accounts (Buyer or Seller) with JWT login, and pages guarded by role
- FAQ and a contact form
- Responsive from phones to wide monitors, with motion that respects reduced-motion settings

### Buyer
- Cart kept in the browser and grouped by seller
- Place an order with a meeting place and phone number, one order per product
- Pay for orders by card (Stripe test mode) from My orders
- Report a listing

### Seller
- Add products with photo upload
- Advertise a listing on the home page, or delete it
- See each buyer's phone number and meeting place

### Admin
- Verify or remove sellers, and remove buyers
- Review reported listings and delete them

## ⚡ Getting started

Needs Node 18+ and the API running (see the backend README).

```bash
npm install
cp .env.example .env   # then fill in the values
npm start
```

| Variable | Purpose |
| -------- | ------- |
| `REACT_APP_API_URL` | API address, `http://localhost:10000` by default |
| `REACT_APP_STRIPE_PK` | Stripe publishable key (`pk_test_...`) |
| `REACT_APP_IMG` | imgbb key for photo uploads |
| `REACT_APP_EMAILJS_*` | EmailJS ids for the contact form |

Photo uploads, card payments and the contact form each need their own key and are simply unavailable without it. Everything else works without them.

`npm test` runs the unit tests and `npm run build` makes a production build.

## ☁️ Deploy on Vercel

Import the repo in Vercel (it detects Create React App) and add the variables above under Environment Variables. `vercel.json` makes direct links such as `/dashboard/my-orders` work after a reload. The variables are baked in at build time, so redeploy after changing one. Set the API's `CLIENT_URL` to the deployed site's address so the browser is allowed to call it.
