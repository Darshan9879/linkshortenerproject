# Link Shortener Project Guidelines

## Read First

- Treat the checked-in code as the source of truth. Keep changes focused and do not refactor unrelated code.
- This project uses Next.js 16, React 19, TypeScript, Tailwind CSS 4, Clerk, Drizzle ORM, and Neon. Do not rely on older Next.js conventions.
- Before changing Next.js behavior, read the relevant installed guide in `node_modules/next/dist/docs/01-app/`. In particular, consult the Server and Client Components, route handlers, proxy, data fetching, mutation, caching, and error-handling guides as applicable. Follow deprecation notices.
- Never expose secrets or place server-only database/authentication logic in client components. Do not modify environment files or commit credentials.
- Use `@/` imports for project modules. Preserve strict TypeScript; do not introduce `any` to bypass a type error.

For detailed guideline on specific topics , reer to the modular documentation in the '/docs' directory. ALWAYS refer to the relevant .md file BEFORE generating any code.

See also: the Clerk auth and protected routes instructions in [docs/agent-instructions.md](docs/agent-instructions.md)
See also: the project architecture summary in [docs/architecture.md](docs/architecture.md)
See also: the UI design guidelines in [docs/ui-design.md](docs/ui-design.md)

## Completion Standard

- Make the smallest complete change that satisfies the request.
- Run the narrowest relevant validation after an edit, then run `npm run lint` for changes that affect application source when practical.
- In the final response, name changed files and validation performed. State clearly when validation could not be run.
