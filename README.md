# ShopSphere

An e-commerce storefront built with React (client) and Express (backend).

## Project structure

```
ShopSphere/
├── backend/          Express API
│   └── server.js     Routes + in-memory product data
└── client/           React + Vite + Tailwind app
    └── src/
        ├── api.js        Talks to the backend
        ├── components/   Navbar, HeroSection, ProductCard
        └── pages/        Home, ProductDetails, Cart, Wishlist, Login, Register, Profile
```

## Setup

Requires Node.js 18 or newer.

```bash
npm install --prefix backend
npm install --prefix client
npm install
```

Or install everything at once:

```bash
npm run install:all
```

## Run

```bash
npm run dev
```

- Client: http://localhost:5173
- Backend: http://localhost:5000

The client reads the API URL from `VITE_API_URL`. Copy `client/.env.example` to
`client/.env` if you need to point it somewhere else.

## API

| Method | Route              | Description           |
| ------ | ------------------ | --------------------- |
| GET    | `/`                | Health check          |
| GET    | `/api/products`    | List all products     |
| GET    | `/api/products/:id`| Get a single product  |

## Status

- [x] Product catalog loaded from the API
- [x] Product detail pages
- [x] Cart and wishlist (in memory, resets on refresh)
- [ ] Database persistence
- [ ] User accounts and checkout

## Roadmap

1. Store products in a database instead of `backend/server.js`
2. Add registration, login, and protected routes
3. Persist cart and wishlist per user
4. Add search, category filters, ratings and reviews
5. Add addresses, checkout, and order history
6. Build an admin panel and deploy
