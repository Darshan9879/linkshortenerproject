# Architecture Overview

---
description: Concise architecture guidance for this project stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Clerk, Drizzle ORM, and Neon.
---

## Audience

Developers and contributors working on features, routes, data access, and deployment.

## Key layers

- **Server vs Client Components:** Prefer Server Components for data-heavy rendering and security-sensitive logic. Use Client Components only when interactivity or browser APIs are required.
- **Route handlers & Middleware:** Use Next.js route handlers for API surface (lightweight, edge-friendly). Implement auth and redirects via middleware for global enforcement (e.g., protecting `/dashboard`).
- **Auth:** All auth is handled exclusively by Clerk. Use Clerk middleware, server-side session checks, or SDK helpers. Trigger sign-in/up via Clerk modals.
- **Data layer:** Use Drizzle ORM to model DB access; connect to Neon for Postgres-compatible hosting. Keep DB logic on the server (route handlers, server components, or server-only modules).
- **UI & styling:** Use Tailwind CSS 4 for styles and design tokens. Keep components small and typed with TypeScript.
- **State & client caching:** Prefer server-rendered data; for client interactions use short-lived caches or React state. Use fetch with appropriate caching options.

## Patterns & practices

- Keep secrets and server-only logic out of client components.
- Use `@/` absolute imports for internal modules.
- Add minimal, focused changes — prefer small PRs.

## Deployment notes

- Target platforms that support Next.js 16 server and Edge runtimes. Ensure environment variables for Clerk and Neon are set in deployment.

## When to update

- Update this file when major stack versions or architectural decisions change.
