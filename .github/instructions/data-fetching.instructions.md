---
description: "Use when fetching, querying, creating, updating, or deleting application data with Drizzle, Neon, Clerk, Server Components, route handlers, or Server Actions."
---

# Data Fetching Guidelines

## Server Boundaries

- Keep database access and Clerk server authentication in Server Components, route handlers, Server Actions, or server-only modules.
- Never import `db` from `@/db`, run Drizzle queries, or access server environment variables in a file marked with `"use client"`.
- Prefer an async Server Component for data used only by its page. Use a route handler only when an HTTP endpoint is needed, and a Server Action for an authenticated mutation.

## Database Conventions

- Import the database client with `import { db } from '@/db'` and tables or inferred types from `@/db/schema`.
- Use Drizzle's typed query API and operators such as `eq`, `and`, and `desc` from `drizzle-orm`; do not assemble SQL strings when the ORM supports the query.
- Preserve strict TypeScript. Use schema-inferred types such as `Link` and `NewLink`; do not introduce `any`.

## Authorization and Ownership

- Derive the authenticated user only on the server with `const { userId } = await auth()` from `@clerk/nextjs/server`.
- Check authentication before accessing protected data. Follow the route's established redirect behavior when `userId` is missing.
- Every query or mutation involving user-owned records must enforce ownership in the database predicate. For links, scope access with `eq(links.owner_id, userId)`.
- Treat route parameters, form values, and client-supplied owner IDs as untrusted. They do not establish authorization and must not replace the ownership predicate.

```ts
const { userId } = await auth()
if (!userId) redirect('/')

const userLinks = await db
	.select()
	.from(links)
	.where(eq(links.owner_id, userId))
	.orderBy(desc(links.created_at))
```

## Rendering and Reliability

- Render intentional empty states for empty collections rather than treating an empty result as an error.
- Add an appropriate error boundary when a user-facing route needs a recovery UI for failed data access.
- Keep initial reads server-rendered. Add client-side data caching only when an interaction requires it and select a cache strategy deliberately.
- After changing data access, run the narrowest relevant validation and `npm run lint` when practical.
