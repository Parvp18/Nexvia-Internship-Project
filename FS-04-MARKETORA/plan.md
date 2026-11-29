# MARKETORA — Phase 1 Architecture & Design Plan

## Product scope
MARKETORA is a premium multi-vendor marketplace with three roles: customer, vendor, and administrator. The first implementation will deliver a working storefront, product discovery, product detail, cart, wishlist, authentication surfaces, vendor workspace, and admin workspace using a shared typed domain model and a server boundary that is ready to swap from demo persistence to PostgreSQL-backed persistence. Financial calculations are represented as integer minor units and are always derived server-side.

The platform is intentionally split into a presentational storefront and role-specific operational workspaces. Core commerce flows are real within the application boundary: product browsing, cart changes, wishlist changes, vendor product management, approvals, order state changes, commission calculations, and ledger views. Payment, email, object storage, and hosted search are adapter interfaces with explicit fallback behavior until credentials are supplied.

## Architecture

- **Frontend:** React + TypeScript + Vite, React Router, TanStack Query, Zustand, React Hook Form, Zod, Framer Motion, and Lucide icons.
- **Backend boundary:** Node.js + Express-style API module with route/controller/service separation. The initial managed runtime serves the web application; API contracts are kept in `src/lib/api` and can be moved behind Express without changing feature components.
- **Persistence:** Prisma schema target for PostgreSQL, with integer minor-unit financial fields. The managed platform database is available for the project, but the requested PostgreSQL contract remains the source-of-truth schema target and is documented in `.env.example`.
- **Cache:** Redis adapter for cart/session/rate-limit concerns with a reconstructible local fallback.
- **Search:** Search service interface with PostgreSQL fallback; Elasticsearch indexing is represented as an integration boundary rather than falsely claiming a hosted cluster is connected.
- **Payments:** Payment adapter with Razorpay/Stripe-compatible concepts, signature verification boundary, and transparent internal ledger. No UI claims funds were split or paid out unless a provider confirms it.
- **Storage:** Signed-upload adapter boundary for product media. Demo catalog imagery uses stable remote image URLs; credentials are never placed in browser code.
- **Validation/security:** Zod request schemas, role and ownership checks, centralized error shape, secure environment parsing, and server-derived totals.

## Domain model plan

The Prisma schema will include: `User`, `CustomerProfile`, `VendorProfile`, `VendorDocument`, `Address`, `Category`, `Product`, `ProductImage`, `ProductVariant`, `Inventory`, `Cart`, `CartItem`, `Wishlist`, `WishlistItem`, `Order`, `VendorOrder`, `OrderItem`, `OrderStatusHistory`, `Payment`, `PaymentAllocation`, `Refund`, `Commission`, `VendorTransaction`, `Payout`, `Review`, `Coupon`, `CouponUsage`, `Notification`, `RefreshToken`, and `AuditLog`.

All models include `createdAt` and `updatedAt` where applicable. Product ownership, vendor approval, unique slugs/SKUs, one review per customer per delivered item, and idempotent payment/webhook identifiers are constrained at the database layer. High-read fields are indexed: product status/category/vendor, order customer/vendor/status, transaction vendor/type, and review product.

Checkout creates one parent order and one vendor order per vendor inside a transaction. It locks or atomically decrements inventory, calculates tax/shipping/discount from server values, records payment and allocations, creates commission rows, and appends a vendor ledger entry. The default commission is 10% (1000 basis points), configurable by admin. Refunds reverse allocations and ledger entries rather than mutating history.

## API contract plan

Public: `GET /api/products`, `GET /api/products/:id`, `GET /api/categories`, `GET /api/products/:id/reviews`.

Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/refresh`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/auth/me`.

Customer: `GET/PATCH /api/profile`, `GET/POST/PATCH/DELETE /api/addresses`, `GET/POST/PATCH/DELETE /api/cart/items`, `GET/POST/DELETE /api/wishlist`, `POST /api/orders/checkout`, `GET /api/orders`, `GET /api/orders/:id`, `POST /api/reviews`, `POST /api/coupons/validate`.

Vendor: `POST /api/vendors/onboarding`, `GET /api/vendors/dashboard`, `GET /api/vendors/orders`, `GET /api/vendors/earnings`, CRUD `/api/vendor/products`, and vendor order-status endpoints. Every mutation enforces vendor ownership and approved status.

Admin: `GET /api/admin/dashboard`, vendor approval/suspension endpoints, product/category moderation, order/refund views, coupon management, review moderation, and commission configuration.

All mutable endpoints validate input with Zod and return `{ data, error, meta }` envelopes. Error responses include a stable code and human-readable message. Controllers remain thin; services own business rules.

## Frontend route plan

- `/` — editorial marketplace home
- `/shop` and `/search` — product discovery with filter/sort state in URL
- `/category/:slug` — category collection
- `/product/:slug` — product detail
- `/wishlist`, `/cart`, `/checkout` — customer purchase flow
- `/account`, `/account/orders`, `/account/orders/:id`, `/account/addresses` — customer workspace
- `/auth/login`, `/auth/register`, `/auth/forgot-password` — auth flows
- `/sell` and `/vendor/onboarding` — vendor invitation/onboarding
- `/vendor`, `/vendor/products`, `/vendor/orders`, `/vendor/earnings`, `/vendor/settings` — vendor workspace
- `/admin`, `/admin/vendors`, `/admin/products`, `/admin/orders`, `/admin/finance`, `/admin/settings` — admin workspace

## Design direction

### Alternatives considered
1. **Editorial atelier commerce** — 0.06 probability.
2. **Quiet luxury catalog** — 0.07 probability.
3. **Neo-market utility** — 0.05 probability.

Chosen direction: **Editorial atelier commerce**.

- **Design movement:** Contemporary editorial retail, blending independent-maker catalogs with restrained Swiss typography and warm print-like surfaces.
- **Core principles:** Product-first composition, tactile warmth, disciplined asymmetry, and operational clarity.
- **Color philosophy:** A warm mineral canvas (#F8F7F4) makes product imagery feel physical; ink-black typography signals trust; terracotta orange (#E8753A) is reserved for actions and moments of energy; sage green confirms healthy commerce states.
- **Layout paradigm:** Alternating editorial bands, split hero compositions, horizontal product rails, and asymmetric feature blocks rather than one repeated centered card grid.
- **Signature elements:** A terracotta “market mark” beside the wordmark; hairline rules with compact uppercase labels; oversized serif campaign headlines paired with practical sans-serif commerce metadata.
- **Interaction philosophy:** Fast, quiet, and legible. Hover reveals secondary imagery or a clear add action; destructive actions are explicit; filters remain visible and reversible.
- **Animation:** 180–260ms ease-out transitions, small image scale/translate on hover, staggered section entrance only on first view, and no animation that delays purchase actions.
- **Typography system:** DM Sans for UI and data; Fraunces or a similar editorial serif for campaign headlines only. Tight uppercase eyebrow labels, generous headline leading, and tabular numbers for money.
- **Brand essence:** An edited marketplace for finding well-made things from independent stores; personality: considered, warm, assured.
- **Brand voice:** Headlines are concise and sensory; CTAs are direct and useful. Examples: “Good things, from good people.” and “Add to your everyday.”
- **Wordmark & logo:** MARKETORA in a custom-spaced uppercase wordmark with a small offset terracotta lozenge/market mark, never a default text logo.
- **Signature brand color:** Burnt terracotta `#E8753A`.

## Project structure

```text
marketora/
  public/manus-routes.json
  src/
    app/                 router, providers, route guards
    components/          reusable commerce and shell components
    data/                typed demo seed catalog and role fixtures
    features/            storefront, cart, vendor, admin, auth modules
    lib/                 API client, schemas, formatting, domain helpers
    pages/               route-level screens
    stores/              Zustand UI/cart/session stores
    styles/              tokens and global styles
    types/               shared domain types
  prisma/schema.prisma
  backend/               API contracts and future server entry modules
  plan.md
  TODO.md
  README.md
  .env.example
  package.json
```

## Milestones

1. Foundation: Vite app, TypeScript, tokens, route manifest, domain fixtures, shared shell, diagnostics.
2. Storefront: homepage, catalog/search/filtering, product details, cart, wishlist, responsive states.
3. Roles: auth surfaces, vendor dashboard/product management, admin dashboard/vendor approvals.
4. Commerce engine: checkout domain, parent/vendor orders, commission and ledger views, status progression.
5. Integration hardening: Prisma schema, API service boundaries, Redis/search/payment/storage adapters, docs.
6. QA and delivery: typecheck/build, route and HTTP verification, responsive visual review, README and limitations.

## Material constraints and transparent limitations

The platform database capability is managed MySQL while the requested application contract is PostgreSQL; the schema will preserve PostgreSQL compatibility and `.env.example` will make the external `DATABASE_URL` requirement explicit. No external payment, S3, Elasticsearch, or email credentials are assumed. Until configured, the application uses deterministic seed data and an internal ledger adapter, clearly labels demo payment behavior, and never claims real settlement. The first delivered slice prioritizes complete, connected user experiences over pretending every third-party service is live.
