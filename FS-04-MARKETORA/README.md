# MARKETORA

MARKETORA is a premium multi-vendor commerce experience for discovering well-made things from independent stores. The project is being built in phases from the approved [architecture and design plan](./plan.md).

## Phase 2 status

The working foundation is now live in the managed Preview runtime. It includes the React + TypeScript + Vite toolchain, Tailwind/PostCSS configuration, TanStack Query, Zustand persistence, React Hook Form + Zod schemas, Framer Motion/Lucide-ready dependencies, the synchronized route manifest, and the editorial storefront shell.

The current interface includes the homepage, category rails, featured/bestseller products, maker profiles, shop/search/filter/sort views, product details, wishlist, cart, demo checkout, authentication surfaces, customer account, vendor workspace, admin workspace, and seller onboarding. Cart and wishlist state persist in the browser through Zustand so the main browse-to-cart loop can be exercised without external credentials.

Phase 3 now adds a validated PostgreSQL Prisma schema, repeatable seed script, Express API entrypoint, bcrypt/JWT application-auth routes with refresh-token rotation, role middleware, Zod request validators, public product routes, centralized errors, and integer-safe commission/multi-vendor checkout services. These server modules are typechecked but are not yet attached to the Vite Preview process because the managed project database is MySQL-compatible while the approved application contract is PostgreSQL.

## Run locally

```bash
pnpm install
pnpm dev
```

The managed project runs Vite on port 3000. For a production build:

```bash
pnpm typecheck
pnpm build
# Phase 3 checks
pnpm typecheck:server
DATABASE_URL='postgresql://user:password@localhost:5432/marketora' pnpm schema:validate
```

## Demo role access

The sign-in page includes explicit demo access buttons for the customer, vendor, and admin workspaces. These are local demo sessions only and do not claim to be production authentication. Use the role switcher on `/auth/login` to inspect each experience.

## Important routes

| Route | Purpose |
| --- | --- |
| `/` | Editorial marketplace home |
| `/shop` | Full catalog with search, filters, and sorting |
| `/category/:slug` | Category collection |
| `/product/:slug` | Product detail and purchase controls |
| `/wishlist` | Saved products |
| `/cart` | Persistent shopping cart |
| `/checkout` | Demo checkout flow |
| `/auth/login` | Customer login and demo role access |
| `/sell` | Vendor proposition |
| `/vendor` | Vendor dashboard |
| `/admin` | Admin dashboard |

## Architecture notes

Product catalog data currently lives in typed fixtures under `src/data/catalog.ts`, while cart, wishlist, and demo session state live in `src/stores/useMarketoraStore.ts`. The next phase will add the PostgreSQL Prisma schema, API contracts, service boundaries, authentication middleware, and transactional multi-vendor checkout domain.

The platform-managed database capability is MySQL, while the requested application contract is PostgreSQL. The schema and `.env.example` therefore preserve PostgreSQL as the explicit source-of-truth target rather than silently presenting the managed database as PostgreSQL. Elasticsearch, S3, Razorpay/Stripe, email, and PDF generation are integration boundaries until provider credentials and deployment configuration are supplied. The current demo checkout is clearly labeled and does not capture or split real money.

## Environment contract

Copy `.env.example` to the server environment. Browser-safe values use the `VITE_` prefix. Server-only secrets include database, Redis, JWT, search, storage, payment, and email credentials. Never commit real values.

## Project structure

```text
src/app             route composition and providers
src/components      shell, product cards, workspace primitives
src/data             typed demo catalog
src/lib              formatting and Zod schemas
src/pages            route-level screens
src/stores           persistent client state
src/styles           design tokens and responsive CSS
backend              Express API, auth, validators, and commerce services
prisma               PostgreSQL schema and repeatable seed script
public                managed route manifest
```

## Next implementation phase

Phase 3 will connect role-aware authentication contracts, add the Prisma schema and seed model, introduce server-side validation/authorization boundaries, and replace the demo session and catalog paths with API-backed services without weakening the current visual system.


## Security audit status (2026-11-28)

The application audit is recorded in [SECURITY-AUDIT.md](./SECURITY-AUDIT.md). Confirmed API controls now include authentication/API rate limiting, cookie-authenticated CSRF checks, explicit Helmet CSP/security headers, production HTTPS redirect and secure-cookie configuration, httpOnly refresh-token cookies, single-use expiring password-reset persistence, redacted security logging, and failed-login audit events. The authentication screen visibly identifies its local demo mode.

The marketplace remains a phase-3 foundation rather than a production commerce release: the Express API is not attached to Vite Preview, frontend auth/cart/order state is not API-backed, vendor/admin/customer route groups and ownership checks are incomplete, MFA/email delivery/payment/webhook/upload/search/Redis integrations are not connected, and infrastructure scans/backups/restore operations require deployment configuration.

## Vercel deployment

The storefront is configured for Vercel as a Vite single-page application. `vercel.json` runs `pnpm build`, publishes `dist`, and rewrites client-side React Router paths to `index.html`, so routes such as `/shop`, `/product/:slug`, `/auth/login`, `/vendor`, and `/admin` work on direct navigation.

The Vercel deployment currently publishes the frontend storefront only. The Express API is not deployed by this Vercel configuration because it requires a PostgreSQL runtime and server-side environment variables. Consequently, the deployed site remains the clearly labeled demo storefront until the API is deployed separately and the frontend API base URL is connected. Do not add `DATABASE_URL`, JWT secrets, payment keys, or other server-only values as `VITE_` variables; Vite exposes `VITE_` variables to the browser.

For a manual deployment from the repository root:

```bash
npx vercel login
npx vercel --prod
```

Use the Vercel project’s production environment settings for any future API deployment. Before calling the marketplace production-ready, deploy the Express API behind HTTPS with PostgreSQL, configure `DATABASE_URL`, distinct `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` values, `FRONTEND_ORIGIN` set to the Vercel production URL, `COOKIE_SECURE=true`, and the remaining provider integrations documented in `.env.example`.

### Deployment status

On 2026-11-29, an anonymous temporary deployment was created at `https://nimble-saffron-zugjuvv.tmp.now`. Vercel temporary deployments expire after approximately 60 minutes and are claim-protected; the URL returns `403 Forbidden` until it is claimed from the private Vercel claim link supplied with the deployment. This is not a permanent production deployment or a public launch URL. After claiming or signing in to Vercel, run `npx vercel --prod` from the repository root to create the permanent production deployment.
