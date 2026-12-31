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

## 📸 Screenshots

| Home | Listings with filters |
| ---- | --------------------- |
| ![Home](docs/readme/01-home.jpg) | ![Listings with filters](docs/readme/02-category-books.jpg) |

| Product page | Placing an order |
| ------------ | ---------------- |
| ![Product page](docs/readme/03-product-details.jpg) | ![Placing an order](docs/readme/04-order-modal.jpg) |

| Cart grouped by seller | Log in |
| ---------------------- | ------ |
| ![Cart grouped by seller](docs/readme/05-cart.jpg) | ![Log in](docs/readme/06-login.jpg) |

| Buyer: my orders | Seller: add a product |
| ---------------- | --------------------- |
| ![Buyer: my orders](docs/readme/10-buyer-my-orders.jpg) | ![Seller: add a product](docs/readme/11-seller-add-product.jpg) |

| Seller: my products | Seller: my buyers |
| ------------------- | ----------------- |
| ![Seller: my products](docs/readme/12-seller-my-products.jpg) | ![Seller: my buyers](docs/readme/13-seller-my-buyers.jpg) |

| Admin: all sellers | Admin: reported items |
| ------------------ | --------------------- |
| ![Admin: all sellers](docs/readme/14-admin-all-sellers.jpg) | ![Admin: reported items](docs/readme/16-admin-reported-items.jpg) |

On phones:

| Home | Product | Cart | My orders |
| ---- | ------- | ---- | --------- |
| ![Home](docs/readme/m-01-home.jpg) | ![Product](docs/readme/m-03-product-details.jpg) | ![Cart](docs/readme/m-05-cart.jpg) | ![My orders](docs/readme/m-10-buyer-my-orders.jpg) |

These show the top of each page. All 17 full pages, at desktop and phone size, are in [`docs/screenshots`](docs/screenshots).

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
