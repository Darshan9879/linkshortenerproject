# UI Design Guidelines

---
description: Quick UI design conventions for the project to ensure consistency and accessibility.
applyTo: **/*.tsx, **/*.ts
---

## Principles

- **Consistency:** Use shared UI components in `components/ui/` for buttons, forms, and layout primitives.
- **Utility-first styling:** Use Tailwind CSS 4 for styles and design tokens; prefer utility classes over ad-hoc CSS.
- **Accessibility:** Ensure interactive elements have accessible names, keyboard focus states, and proper ARIA where needed.
- **Responsiveness:** Design components mobile-first and verify breakpoints for common screen sizes.
- **TypeScript-first components:** All UI components should be typed; avoid `any` and prefer explicit props interfaces.

## Components

- Build small, composable components. Keep presentational logic in UI components and business logic in hooks or higher-level containers.
- Reuse `components/ui/button.tsx` and other primitives for consistent look and feel.

## Clerk modals

- Trigger Clerk sign-in and sign-up via modal flows; do not implement custom auth UI. Ensure modal triggers are reachable from primary navigation and key call-to-action buttons.

## Theming & Tokens

- Manage colors, spacing, and typography through Tailwind configuration and component-level classes. Prefer semantic class names via utility composition.

## When to update

- Update this file when UI conventions change or new shared components are added.
