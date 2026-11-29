# TaskFlow

TaskFlow is a premium dark-first multi-tenant project management workspace inspired by Linear and Jira. This repository contains the first connected vertical slice: a polished public marketing page, responsive workspace shell, overview dashboard, projects, issues, kanban board, reports, settings, typed Express API, tenant-aware domain model, and Prisma schema.

## Run locally

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The app listens on `PORT` (3000 by default). `pnpm build` creates the browser bundle in `dist/client` and the server bundle in `dist-server`.

## Deploy to Vercel

This repository includes a Vercel configuration for the Vite frontend and Express API. Vercel serves the frontend from `dist/client` and routes `/api/*` and `/health` to the serverless entrypoint at `api/index.ts`.

### Dashboard deployment

1. Import this repository into Vercel.
2. Keep the detected framework as **Vite**.
3. Confirm the build command is `pnpm build`, the install command is `pnpm install --frozen-lockfile`, and the output directory is `dist/client`.
4. Add `ALLOW_DEMO_API=false` in the **Production** environment. This is the safe default because authentication, tenant authorization, and durable persistence are not implemented yet.
5. Deploy and verify `/health` returns HTTP `200`.

### CLI deployment

After installing and authenticating the Vercel CLI, run:

```bash
vercel --prod
```

Set the production safety variable before deployment if it is not already configured:

```bash
vercel env add ALLOW_DEMO_API production
```

### Temporary deployment without a Vercel password

If you do not have access to the Vercel account yet, create a temporary claimable deployment from the project root:

```bash
pnpm dlx vercel deploy --temporary
```

Vercel prints a temporary URL and a claim URL. Open the claim URL, sign in with the Vercel account you want to own the project, and claim it before the temporary deployment expires. Temporary deployments are intended for handoff and may be protected from unauthenticated requests until claimed.

The deployed frontend is intentionally usable as a marketing page, but workspace API calls will show the fail-closed production message until real authentication, tenant authorization, and durable persistence are connected.

## Connected functionality

The overview, projects, issues, and board screens consume the Express REST API. Issue creation and status changes persist for the running process and invalidate the corresponding TanStack Query cache. The board supports drag-and-drop status changes with a clear five-column workflow. Demo data is explicitly scoped to the `org-orbit` / Orbit Labs workspace and is safe to replace with a Prisma repository.

## Architecture

- `src/client`: React routes, workspace shell, marketing site, feature screens, API client, and design tokens.
- `src/server`: Express server, health check, REST endpoints, typed demo repository, and validation.
- `src/shared`: shared domain types.
- `prisma/schema.prisma`: normalized tenant-aware schema with composite indexes and organization relationships.
- `public/manus-routes.json`: managed route manifest.
- `plan.md` and `TODO.md`: approved implementation direction and explicit outcome checklist.
- `SECURITY_AUDIT_REPORT.md`: evidence-based checklist audit with corrected claims, findings, and production blockers.

## Production follow-ons

The visual/product foundation is real, and the Express API now includes secure headers, bounded JSON input, trusted-origin configuration, CSRF-origin checks for state-changing requests, rate limits, safe API errors, and a custom client 404 view. Because authentication, tenant authorization, and durable persistence are not implemented yet, production now fails closed for the in-memory demo API unless `ALLOW_DEMO_API=true` is explicitly set for a controlled demonstration. The following are intentionally not claimed as complete in this slice: email/password authentication with refresh rotation; Prisma repository authorization and production tenant enforcement; full RBAC middleware; Socket.IO; Redis/BullMQ workers; object storage attachments; immutable audit persistence; HMAC webhooks; Stripe checkout/subscription synchronization; OpenAPI generation; and the full automated browser/API journey suite. Do not use demo data as a production tenancy boundary.

## Docker and CI

`Dockerfile` builds the client and server into a Node 22 runtime. `.github/workflows/ci.yml` runs install, typecheck, test, and build checks. `docker-compose.yml` provides local MySQL and Redis services matching the declared environment contract.
