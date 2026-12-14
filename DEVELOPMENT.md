# Development Handoff Report

## 1. Features Completed
- **User Authentication**: Registration and login with JWT (`/api/auth` dummy route and `/auth` routes). 
- **Protected Routes**: JWT middleware (`protect`) and role‑based access (`authorize`).
- **Product Catalog (Public)**: List active products, filter by category, get details, search (routes in `publicProductRoutes.js`).
- **Inquiries**: Customers can ask questions; merchants can list and reply to inquiries (`inquiryController.js`).
- **Orders**: Place order, view own orders, cancel, merchant order list, status updates (`orderController.js`).
- **Reviews**: Customers add reviews; public list of reviews per product (`reviewController.js`).
- **Store Profile**: Model for merchant store information.
- **Basic Frontend Pages**: Auth, Cart, Home, Product listings, Merchant dashboards, etc.

## 2. Features Currently Being Developed
- **Full Product Management** (create / update / delete) – skeleton services exist but controller/routes are missing.
- **Email & Notification Service** – service files are present (`emailService.js`) but not wired.
- **Payment Integration** – order service expects a payment method but no gateway logic.
- **Public Product Controller** – route file exists (`publicProductRoutes.js`) but controller implementation is missing.
- **Inquiry Routes** – controller exists but route file is absent.

## 3. Features Still Pending
- **Admin Dashboard**
- **Analytics / Reporting**
- **Search indexing & pagination for large catalogs**
- **Full test suite**
- **CI/CD pipeline**
- **Docker / deployment scripts**

## 4. Database Models Created
- `User`
- `Category`
- `Product`
- `Order`
- `Inquiry`
- `Review`
- `Store`

## 5. API Endpoints Implemented
| Method | Path | Controller |
|--------|------|------------|
| POST   | `/auth/register` | `authController.registerCustomer` |
| POST   | `/auth/login`    | `authController.login` |
| GET    | `/auth/merchant/dashboard` | (protected) |
| GET    | `/auth/customer/profile`   | (protected) |
| POST   | `/orders` | `orderController.placeOrder` |
| GET    | `/orders/my` | `orderController.getMyOrders` |
| GET    | `/orders/:id` | `orderController.getOrder` |
| DELETE | `/orders/:id` | `orderController.cancelOrder` |
| PATCH  | `/orders/:id/status` | `orderController.updateStatus` |
| GET    | `/orders` (merchant) | `orderController.listOrders` |
| POST   | `/inquiries` | `inquiryController.askQuestion` |
| GET    | `/inquiries` | `inquiryController.listInquiries` |
| PATCH  | `/inquiries/:id/reply` | `inquiryController.reply` |
| GET    | `/products/:productId/inquiries` | `inquiryController.getInquiriesForProduct` |
| GET    | `/products` (public) | `publicProductController.getAllActive` |
| GET    | `/products/category/:categoryId` | `publicProductController.getByCategory` |
| GET    | `/products/:id` | `publicProductController.getById` |
| GET    | `/products/search` | `publicProductController.search` |
| POST   | `/reviews` | `reviewController.addReview` |
| GET    | `/reviews/product/:id` | `reviewController.listReviews` |

## 6. Important Business Logic
- **Registration**: Validation of required fields, email format, unique email, password hashing with bcrypt.
- **Login**: Credential check, JWT payload `{id, role}`.
- **JWT Middleware**: Verifies token, attaches user (sans password) to `req.user`.
- **Authorization**: `authorize(...roles)` ensures role‑based access.
- **Order Placement**: Captures snapshot of items, validates delivery method, computes subtotal, enforces status workflow.
- **Order Status Flow**: `Placed → Confirmed → Ready → Out for Delivery → Completed / Cancelled`.
- **Product Discount Validation**: `discountPrice` must be lower than `price`.
- **Review Uniqueness**: One review per customer‑product pair enforced via unique index.
- **Inquiry Uniqueness**: Unique combination of customer‑product‑question.

## 7. Known Bugs / Errors
- **Missing Controllers**: `publicProductController.js` file not found; routes will 500.
- **Missing Inquiry Routes**: No route file for inquiries, so endpoints are not reachable.
- **Incorrect Middleware Import**: Routes import `auth` from `../middleware/auth` but the file is `authMiddleware.js` exporting `protect`/`authorize`. This causes runtime errors.
- **Dummy Data in `backend/index.js`**: Uses hard‑coded dummy users/products unrelated to DB models.
- **Photo Validator Syntax**: Uses `&` instead of logical `&&` – may throw a syntax error.
- **Discount Price Validator**: Uses `v == null || v < this.price`; `this` may not be bound correctly in arrow functions (should be regular function) – currently a regular function, okay.

## 8. Environment Variables Required
- `PORT` – server port (default `3000`).
- `JWT_SECRET` – secret key for signing JWTs; there is no insecure fallback.
- `JWT_EXPIRES_IN` – token expiration (e.g., `1d`).
- `MONGODB_URI` – MongoDB connection string. The backend connects to MongoDB before accepting requests and will not start if this or `JWT_SECRET` is missing.

Copy `backend/.env.example` to `backend/.env`, then set `MONGODB_URI` to your MongoDB instance and replace `JWT_SECRET` with a private random value. Customer registration and login are available at `POST /api/auth/register` and `POST /api/auth/login` (the legacy `/auth` paths remain available). Registration hashes passwords with bcrypt and creates customer records in MongoDB; login verifies the hash and returns a JWT and public user details.

To create local demo accounts, run `npm run seed:demo` from `backend/` after configuring MongoDB. This creates a customer (`demo.customer@example.com` / `DemoCustomer123!`) and merchant (`demo.merchant@example.com` / `DemoMerchant123!`); existing same-role accounts are left unchanged. The script refuses to run in production unless `ALLOW_DEMO_USERS_IN_PRODUCTION=true` is explicitly set. These are development credentials; do not use them in a public deployment.

## Deploying to Vercel

Deploy the frontend and API as two Vercel projects connected to the same Git repository:

1. Create a Vercel project with **Root Directory** set to `frontend`. Vercel detects Vite and runs the frontend build. The included `frontend/vercel.json` sends deep links to the SPA entry point.
2. Create another Vercel project from the same repository with **Root Directory** set to `backend`. Vercel detects the exported Express app in `backend/index.js`.
3. Add `MONGODB_URI` and a strong, private `JWT_SECRET` to the backend project's Vercel environment variables. Add `JWT_EXPIRES_IN` and any email or notification settings only if those features are configured. Ensure your MongoDB provider permits connections from the deployed API.
4. Copy the backend's production URL into the frontend project's `VITE_API_URL` environment variable, followed by `/api` (for example, `https://your-api.vercel.app/api`). Redeploy the frontend after setting it, because Vite embeds this value at build time.
5. Test registration and login on the deployed frontend. Do not use demo account credentials in a public deployment.

The backend connects to MongoDB when a request arrives, which supports Vercel's serverless Express runtime and retains the existing `npm start` local workflow.

## 10. Commands to Run
**Backend**:
```bash
cd backend
npm install
npm start   # connects to MongoDB, then runs node index.js
```
**Frontend**:
```bash
cd frontend
npm install
npm run dev   # starts Vite dev server
```

## 11. Next Immediate Task
Implement the missing **public product controller** (`backend/controllers/publicProductController.js`) and wire it to the existing `publicProductRoutes.js`. This will make the public product catalog functional and allow the frontend to fetch real product data.
