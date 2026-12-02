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
- `JWT_SECRET` – secret key for signing JWTs.
- `JWT_EXPIRES_IN` – token expiration (e.g., `1d`).
- `MONGODB_URI` – connection string for MongoDB (not referenced yet but required for production).

## 9. Commands to Run
**Backend**:
```bash
cd backend
npm install
npm start   # runs node index.js
```
**Frontend**:
```bash
cd frontend
npm install
npm run dev   # starts Vite dev server
```

## 10. Next Immediate Task
Implement the missing **public product controller** (`backend/controllers/publicProductController.js`) and wire it to the existing `publicProductRoutes.js`. This will make the public product catalog functional and allow the frontend to fetch real product data.
