# Auth and Protected Routes (Clerk)

---
description: This file describes how authentication and protected routes are handled in the app.
---

## Guidelines

- **Auth provider:** All authentication must be handled exclusively by Clerk. Do not add or rely on other auth methods.
- **Protected route:** The `/dashboard` page is a protected route and requires users to be signed in.
- **Redirect behavior:** When an unauthenticated user tries to access the `/dashboard` page, redirect them to the homepage (`/`) (which will trigger sign-in).
- **Sign-in / Sign-up UI:** Always launch Clerk sign-in and sign-up flows via Clerk modals (do not implement custom standalone forms).

## Implementation notes

- Use Clerk's Next.js / React SDK to enforce authentication on server and client where appropriate.
- Prefer server-side protection (middleware or server components) for `/dashboard`; use Clerk client helpers (e.g., `useUser`, `isSignedIn`) for client guards when needed.
- Trigger modal flows with Clerk SDK functions (e.g., `openSignIn`, `openSignUp`) instead of embedding custom forms.

## When to update

- Update this file if auth requirements or Clerk integration details change.
