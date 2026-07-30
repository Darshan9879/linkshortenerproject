# Project-Wide Instructions

## Data Mutations

- Implement all application data mutations with Next.js Server Actions. Do not use route handlers for create, update, or delete operations.
- Call Server Actions from Client Components. Keep the client component focused on user interaction and UI state.
- Name every Server Action module `actions.ts` and colocate it in the same directory as the Client Component that calls it.
- Define explicit TypeScript types for every Server Action input and return value. Do not use `FormData` as a Server Action parameter type.
- Treat all Server Action inputs as untrusted. Validate every input inside the Server Action with Zod before performing authentication, authorization, or database work.
- Keep database access, Clerk server authentication, authorization, and mutations inside the Server Action. Follow the focused guidance in `.github/instructions/data-fetching.instructions.md` for ownership and Drizzle conventions.
