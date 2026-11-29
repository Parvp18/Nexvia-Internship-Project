# TaskFlow delivery outcomes

## 1. Product shell and visual system
- [x] Ship a responsive TaskFlow public surface with navigation, hero, feature showcase, pricing, FAQ, footer, and clearly identified demo testimonials.
- [x] Ship a cohesive dark-first application shell with light-theme support, consistent spacing, restrained borders, professional typography, accessible tooltips, loading/empty/error/success states, and keyboard-friendly navigation.
- [x] Keep the visual identity distinctive: deep charcoal surfaces, neutral borders, cool-lilac accent, signal rails, compact metadata, and no generic AI dashboard patterns.

## 2. Workspace overview and navigation
- [x] Provide workspace switching, Overview, My tasks, Inbox, Projects, Issues, Boards, Sprints, Reports, Team, and Settings navigation.
- [x] Display personalized greeting, active project overview, assigned work, overdue work, upcoming deadlines, sprint progress, recent activity, team workload, and project completion metrics from API-backed or explicitly labeled demo data.
- [x] Provide global search entry point and issue-list navigation; command-palette behavior remains a follow-on.

## 3. Tenant-aware foundation
- [x] Model User, Organization, WorkspaceMember, Project, Board, Issue, Sprint, Workflow, WorkflowStatus, Comment, ActivityLog, and Subscription relationships with tenant ownership, timestamps, indexes, unique constraints, and organization relationships in Prisma.
- [ ] Ensure every API request resolves authorized organization membership and scopes tenant-owned reads/writes; the current demo repository is explicitly scoped but does not yet provide production authentication.
- [ ] Add explicit cross-tenant access tests and backend permission enforcement.

## 4. Authentication and permissions
- [ ] Support registration, login, email verification, forgot password, password reset, secure password hashing, JWT access tokens, refresh-token rotation, logout, protected routes, and session management.
- [ ] Implement reusable RBAC middleware for Super Admin, Organization Owner, Admin, Project Manager, Member, and Viewer permissions across organization, projects, issues, sprints, workflows, billing, and settings.
- [ ] Allow users to create an organization or accept an invitation and switch among organizations.

## 5. Projects, issues, and board
- [x] Support project read views, progress, status, leads, descriptions, due dates, and API-backed project cards.
- [x] Support issue ID, title, description, status, priority, assignee, labels, story points, project, timestamps, search, and a professional detail drawer; issue creation and status changes are connected to the API.
- [x] Provide a five-column Kanban workflow with drag-and-drop status changes, filters/search seams, project members, issue cards, and status persistence for the running repository.
- [ ] Add durable Prisma repositories, reordering, custom columns, saved board preferences, and rollback behavior.

## 6. Collaboration and operational modules
- [ ] Support sprint lifecycle, backlog, goals, dates, issue assignment, story point totals, completed points, remaining tasks, progress, burndown, and velocity using real data.
- [ ] Support custom workflow statuses, colors, ordering, allowed transitions, project assignment, and backend transition validation.
- [ ] Support comments, edits/deletes with permission checks, @mentions, attachments with type/size validation, activity history, notifications, and real-time issue updates.
- [ ] Record immutable audit events for login, project/issue/status/member/role/billing/workflow changes with actor, organization, action, entity, timestamp, and metadata.

## 7. Platform services and billing
- [ ] Use Redis and BullMQ seams for assignment/mention/due-date/sprint/invitation/report jobs with retry handling, failed-job logging, and duplicate-notification protection.
- [ ] Support admin-configured webhooks with generated secrets, event subscriptions, HMAC signatures, retries, and delivery logs.
- [ ] Integrate Stripe test-mode plans, checkout, customer/subscription synchronization, billing history, upgrade/downgrade/cancel, webhooks, and backend-enforced limits for Free, Pro, and Enterprise.

## 8. API, data, testing, and delivery
- [x] Organize the first REST routes under `/api/projects`, `/api/issues`, plus `/health`, with validation, filtering, consistent errors, and typed client helpers; domain route expansion remains open.
- [x] Add Prisma schema, initial migration, safe demo seed data, `.env.example`, Docker Compose with MySQL/Redis health checks, and GitHub Actions for install, typecheck, tests, and build.
- [x] Add a repository test plus HTTP checks for health, route manifest, issue creation, and issue status mutation; broader Vitest/Supertest/React Testing Library coverage remains open.
- [x] Clearly document completed features and remaining limitations; do not present unimplemented production integrations as functional.
