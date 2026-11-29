# MARKETORA API contract — Phase 3

The API uses REST with JSON envelopes: successful responses use `{ "data": ..., "meta": ... }`; failures use `{ "error": { "code", "message", "details" } }`. All mutable inputs are validated with Zod and all money is represented as integer minor units (paise for INR).

## Authentication

`POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/refresh`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, and `GET /api/auth/me` form the JWT/bcrypt application-auth boundary requested in the master brief. The access token is short-lived; refresh tokens are rotated and stored as hashes. The application cookie is intentionally named `marketora_session` because this is custom application authentication, not Manus OAuth.

`requireAuth` validates a bearer token or the application cookie. `requireRole('VENDOR')` and `requireRole('ADMIN')` are backend gates; frontend route protection is not considered sufficient authorization. Vendor mutations must additionally compare the authenticated vendor ID with the resource owner.

## Public catalog

`GET /api/products` accepts `q`, `category`, `vendor`, `minPrice`, `maxPrice`, `rating`, `sort`, `page`, and `pageSize`. `GET /api/products/:id`, `GET /api/categories`, `GET /api/products/:id/reviews`, and `GET /api/vendors/:slug` provide detail views. PostgreSQL is the source of truth; the Elasticsearch adapter will be an optimization with a PostgreSQL fallback.

## Customer and commerce

`GET /api/cart`, `POST /api/cart/items`, `PATCH /api/cart/items/:id`, `DELETE /api/cart/items/:id`, `GET/POST/DELETE /api/wishlist`, `GET/POST/PATCH/DELETE /api/addresses`, `POST /api/orders/checkout`, `GET /api/orders`, `GET /api/orders/:id`, `POST /api/orders/:id/cancel`, `POST /api/reviews`, and `POST /api/coupons/validate` support customer behavior.

Checkout accepts item identities, quantities, address ID, coupon code, and an idempotency key. It never accepts client prices, totals, discount values, commission values, or payment status. The server reads prices and stock from PostgreSQL inside a transaction, creates one parent Order, one VendorOrder per vendor, OrderItems, PaymentAllocation rows, Commission rows, and VendorTransaction ledger entries, then commits once. Provider verification is a separate idempotent step.

## Vendor and admin

Vendor routes include `POST /api/vendors/onboarding`, `GET /api/vendors/dashboard`, `GET /api/vendors/orders`, `GET /api/vendors/earnings`, and CRUD `/api/vendor/products`. Admin routes include `GET /api/admin/dashboard`, `GET /api/admin/vendors`, `PATCH /api/admin/vendors/:id/approve`, `PATCH /api/admin/vendors/:id/reject`, `PATCH /api/admin/vendors/:id/suspend`, `GET /api/admin/orders`, `GET /api/admin/analytics`, `POST /api/admin/coupons`, and payment/refund/review moderation routes.

## Provider boundaries

`POST /api/payments/create-order`, `POST /api/payments/verify`, and `POST /api/payments/webhook` are provider adapters. Webhook signatures and idempotency keys are mandatory. If Razorpay or Stripe test mode cannot perform live split settlement, the platform reports an internal payable ledger and payout status only; it does not claim funds were transferred.
