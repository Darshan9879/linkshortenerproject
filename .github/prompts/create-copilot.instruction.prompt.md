---
name: create-copilot-instructions
description: "Create or update concise project-wide GitHub Copilot instructions"
argument-hint: "Describe the project conventions or requirements to capture"
agent: instructions generator agent
---

Create or update `.github/copilot-instructions.md` with the project-wide conventions supplied below.

- First inspect the existing repository structure and `.github/instructions/` files.
- Ask for clarification when the supplied requirements are missing or ambiguous.
- Keep the instructions concise, actionable, and specific to conventions that apply across the project.
- Do not duplicate guidance already covered by focused instruction files; reference those files when appropriate.
- Include clear headings and Markdown lists where they improve scanability.
- Preserve existing user-authored instructions unless they conflict with the new requirements.

Requirements to capture:

${input:requirements}
