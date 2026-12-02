# TODO

## Completed Features
- User authentication (register, login) with JWT.
- JWT middleware (`protect`) and role‑based access (`authorize`).
- Public product catalog endpoints (list, filter, detail, search) – routes exist, controller pending.
- Inquiry handling (question, list, reply) – controller implemented, routes missing.
- Order management (place, view, cancel, status updates) for customers and merchants.
- Review system (add, list) with uniqueness constraint.
- Store profile model.
- Basic frontend pages for auth, cart, product browsing, merchant dashboards.

## In‑Progress / Under Development
- Implement `publicProductController.js` and connect to `publicProductRoutes.js`.
- Add routes for inquiries (`inquiryRoutes.js`).
- Wire up email/notification services.
- Integrate payment gateway logic into order service.
- Build full product management (create, edit, delete) in backend.
- Replace dummy data in `backend/index.js` with real DB connections.

## Pending / Future Work
- Admin dashboard and analytics.
- Comprehensive test suite and CI pipeline.
- Dockerisation and deployment scripts.
- Search indexing, pagination for large product catalogs.
- Environment configuration for production (MongoDB URI, secrets). 
- Documentation, API spec (OpenAPI), and client SDK.

## Known Issues / Bugs
- Missing `publicProductController.js` leads to 500 errors on product APIs.
- No route file for inquiries; endpoints are unreachable.
- Routes import `auth` from `../middleware/auth` but the actual file is `authMiddleware.js` (exported functions `protect`/`authorize`).
- Photo validator uses `&` instead of logical `&&`.
- Dummy data in `backend/index.js` conflicts with real models.

## Next Immediate Task
Create `backend/controllers/publicProductController.js` with functions:
- `getAllActive` – fetch active products with pagination, filters, sorting, and optional search (`q`).
- `getByCategory` – list active products for a given category ID.
- `getById` – return product details if `isActive`.
- `search` – alias that forwards to `getAllActive` with `q` query.
Export the functions and ensure they use the `Product` model and populate `category`.

Once the controller is in place, update `publicProductRoutes.js` to import it (currently it imports `publicCtrl` from a non‑existent file) and run the backend to verify the endpoints.
