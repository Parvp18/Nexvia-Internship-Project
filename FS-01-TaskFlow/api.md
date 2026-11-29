# TaskFlow API (vertical slice)

All responses are JSON. Production routes must resolve organization membership from the authenticated session before querying tenant-owned data.

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Runtime health response. |
| GET | `/api/overview` | Orbit Labs overview, metrics, projects, issues, and recent activity. |
| GET | `/api/projects` | Tenant-scoped project list. |
| GET | `/api/issues?search=&status=` | Tenant-scoped issue list with optional filtering. |
| POST | `/api/issues` | Create a validated issue title in the active project. |
| PATCH | `/api/issues/:id` | Update status or priority after authorization. |

The current slice uses an in-process repository to make the Preview immediately usable. Replace it with Prisma service methods while retaining the same response shapes and organization-aware query predicates.
