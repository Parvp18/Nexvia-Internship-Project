# TaskFlow implementation plan

## Product scope and delivery approach

TaskFlow will be delivered as a cohesive managed web project with a React + TypeScript Vite client, an Express TypeScript server, Prisma schema/migrations for the managed SQL database, Redis-ready background-job seams, and a documented REST API. The initial vertical slice prioritizes a credible product surface: public marketing page, responsive authenticated workspace shell, overview dashboard, projects, issues, kanban board, and issue-detail interactions backed by a small REST API and realistic seed data. Subsequent modules will extend the same tenant-aware domain boundaries rather than replacing the foundation.

The platform database is the managed SQL capability provided by the project runtime; Prisma will keep the schema portable and use an environment-provided connection string. The domain model carries organization/workspace ownership on tenant-owned records and the server resolves the active organization from authenticated membership, never trusting a client-supplied tenant identifier. Demo mode is explicit and seeded; production auth, refresh-token rotation, Stripe, Socket.IO, BullMQ workers, attachments, and outbound webhooks remain isolated behind server modules and documented as follow-on work until their credentials and persistence contracts are wired.

## Architecture

- `src/client`: React app, route-level screens, layouts, feature components, typed API client, query state, and design system.
- `src/server`: Express app, routes, middleware, domain services, seed data, and health endpoint. The first slice uses a typed in-process repository so the UI works immediately; Prisma schema and repository interfaces make the persistence boundary replaceable.
- `prisma`: normalized tenant-aware schema, seed notes, and future migration home.
- `public`: route manifest and static metadata.
- `tests`: API and UI test seams for tenant isolation, issue mutations, forms, and board behavior.
- `docs`: API and deployment notes.

The server is served from the same Node process in development. Vite handles client transforms through the Express middleware in development, and the production build emits `dist/client` while the server serves the built SPA and `/api/*` routes. All browser routes are root-relative so managed Preview iframe embedding remains stable.

## Design direction

Three possible directions were considered:

1. **Quiet command-center / Linear editorial** — 0.07 probability.
2. **Nocturne operations desk / premium enterprise console** — 0.06 probability.
3. **Warm studio planner / tactile Notion workspace** — 0.08 probability.

### Chosen direction: Quiet command-center / Linear editorial

**Design Movement:** Swiss editorial systems design translated into a dark product command center: precise, calm, and information-dense without feeling mechanical.

**Core Principles:** hierarchy before decoration; surfaces recede so work is prominent; one accent color carries intent; every interaction should feel reversible and legible.

**Color Philosophy:** deep charcoal and graphite establish focus, cool lilac marks action and selection, mint indicates healthy progress, amber signals attention, and coral is reserved for destructive or overdue states. The palette should feel like a well-lit operations room rather than a neon dashboard.

**Layout Paradigm:** a persistent left rail paired with a wide, asymmetric content canvas. Overview uses a narrow signal column and a generous activity/work column instead of a centered card grid. Boards and issue lists become full-bleed work surfaces inside the same frame.

**Signature Elements:** a small lilac square mark with a diagonal cut for the wordmark; thin “signal rails” beside status groups; compact monospaced metadata labels for IDs, dates, and counts.

**Interaction Philosophy:** hover reveals affordances without shifting layout; drawers preserve list context; filters are composable chips; mutations optimistically update the visible surface and provide quiet toast feedback.

**Animation:** use 160–220ms ease-out transitions for surfaces and opacity, a 300ms staged entrance for page-level sections, and restrained lift/fade on cards. Avoid springy or decorative motion; animate board drops and drawer entry because they communicate state change.

**Typography System:** Inter (or system sans fallback) for UI and display, with a mono fallback for issue IDs and quantitative metadata. Use 12px uppercase tracking for section labels, 14px body text, 15–16px controls, and 28–34px page headings.

**Brand Essence:** TaskFlow is the composed project command center for teams who want clarity without ceremony; precise, calm, and capable.

**Brand Voice:** direct, encouraging, quietly confident. Example lines: “Move the work that matters.” and “A clear view of every commitment.”

**Wordmark & Logo:** “TaskFlow” in a compact semibold wordmark preceded by a 12px lilac square split by a diagonal negative-space notch, echoing a task moving through a workflow.

**Signature Brand Color:** `#A49BFF`, a cool lilac that is distinct from generic SaaS blue and is used sparingly for primary actions and selected states.

## Build workflow

1. Scaffold the monorepo-style single package and install the minimum reviewed dependencies.
2. Implement tokens, layout primitives, public navigation, and route manifest.
3. Add Express health/API endpoints and typed demo repository.
4. Connect dashboard, projects, issues, board, and issue drawer to API state.
5. Add validation, tests, Prisma schema, Docker/CI documentation, and environment examples.
6. Run diagnostics, build, HTTP checks, and a read-only requirement review before checkpointing.

## Constraints and known follow-ons

The requested full production platform is intentionally larger than one implementation pass. The first delivered slice must be real and connected; anything not wired must be labeled in the README and UI rather than presented as complete. The architecture leaves explicit seams for JWT/refresh sessions, tenant-aware Prisma repositories, RBAC middleware, Redis/BullMQ, Socket.IO, Stripe, storage, and webhooks.
