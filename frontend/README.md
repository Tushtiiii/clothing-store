# Aaranya storefront

A responsive Indian occasionwear storefront and merchant workspace built with React, Vite, and React Router.

## Run locally

From the repository root:

```powershell
npm --prefix frontend install
npm --prefix frontend run dev
```

The UI is available at `http://localhost:5173`. Check the frontend with:

```powershell
npm --prefix frontend run lint
npm --prefix frontend run build
```

## Included flows

- Browse, search, sort, and filter women's clothing products fetched from FakeStoreAPI.
- View product details, add products to a persistent bag, and complete a demo checkout.
- See local demo orders and submit product reviews or questions.
- Manage sample products, collections, inventory, order statuses, reviews, inquiries, and studio profile in the merchant workspace.

Catalog products are fetched through the backend's `/api/fake-store/womens-clothing` proxy, which calls FakeStoreAPI's women's-clothing category endpoint. The upstream currently returns six products and does not provide stock or discount fields; those values are not invented. Listing pagination, sorting, category filtering, and search run against the fetched collection in the browser.

Cart, checkout, and merchant workspace data are stored in the browser's local storage. Checkout records an order locally and does not collect payment or send a real order to a server. Registration and sign-in call `/auth/register` and `/auth/login` on `VITE_API_URL` (defaults to `http://localhost:3000/api`); the backend exposes these as `/api/auth/register` and `/api/auth/login` and must have a MongoDB connection configured.

## Photography

The sample product photography is bundled locally and used under the Unsplash License:

- `public/images/saree-editorial.jpg` — Dhruv Vishwakarma, [Young woman in a traditional Indian sari](https://unsplash.com/photos/young-woman-in-a-traditional-indian-sari-Tz1MpLB9xtE).
- `public/images/festive-gown.jpg` — Asif Gulzar, [Woman in ornate yellow and blue traditional dress](https://unsplash.com/photos/woman-in-ornate-yellow-and-blue-traditional-dress-ten0FJ1sDBc).
