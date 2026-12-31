# Black Cats

A marketplace for second-hand items. Sellers list products, buyers order and
pay for them with Stripe, and an admin looks after sellers, buyers and reported
items.

React 18, React Router, React Query, Tailwind CSS, Stripe Elements.
API: [blackcats-backend](https://github.com/MuntasirAbid/blackcats-backend)

## Features

- Search, and filter listings by category, price, location and verified sellers, with sorting and paging
- Featured (advertised) listings on the home page
- Product page with seller details and a verified-seller badge
- Cart in the browser, grouped by seller; placing orders creates one order per product, with a meeting place and phone number
- Pay for orders by card (Stripe test mode) from My Orders
- Sellers add products (with photo upload), advertise or delete them, and see who bought
- Admins verify or remove sellers and buyers, and review reported products
- Email and password accounts with Buyer or Seller roles; pages are guarded by role

## Screenshots

![Home page](docs/screenshots/desktop/01-home.png)

| | |
| --- | --- |
| ![Listings with filters](docs/screenshots/desktop/02-category-books.png) | ![Product page](docs/screenshots/desktop/03-product-details.png) |
| ![Placing an order](docs/screenshots/desktop/04-order-modal.png) | ![Cart grouped by seller](docs/screenshots/desktop/05-cart.png) |
| ![Buyer orders](docs/screenshots/desktop/10-buyer-my-orders.png) | ![Seller products](docs/screenshots/desktop/12-seller-my-products.png) |
| ![Add a product](docs/screenshots/desktop/11-seller-add-product.png) | ![Admin sellers](docs/screenshots/desktop/14-admin-all-sellers.png) |

On phones:

<p>
  <img src="docs/screenshots/mobile/01-home.png" width="22%" alt="Home on a phone">
  <img src="docs/screenshots/mobile/03-product-details.png" width="22%" alt="Product on a phone">
  <img src="docs/screenshots/mobile/05-cart.png" width="22%" alt="Cart on a phone">
  <img src="docs/screenshots/mobile/10-buyer-my-orders.png" width="22%" alt="Orders on a phone">
</p>

All 17 pages at desktop and phone size are in [`docs/screenshots`](docs/screenshots).

## Run it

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

Photo uploads, card payments and the contact form each need their own key and
are simply unavailable without it. Everything else works without them.

`npm test` runs the unit tests and `npm run build` makes a production build.

## Deploy on Vercel

Import the repo in Vercel (it detects Create React App) and add the variables
above under Environment Variables. `vercel.json` makes direct links such as
`/dashboard/my-orders` work after a reload. The variables are baked in at build
time, so redeploy after changing one. Set the API's `CLIENT_URL` to the
deployed site's address so the browser is allowed to call it.

## Demo accounts

After running `npm run seed` in the backend:

| Role | Email | Password |
| ---- | ----- | -------- |
| Admin | `admin.demo@example.com` | `Demo@12345` |
| Seller | `seller.demo@example.com` | `Demo@12345` |
| Buyer | `buyer.demo@example.com` | `Demo@12345` |

To try a payment, use the Stripe test card `4242 4242 4242 4242` with any
future date and CVC.
