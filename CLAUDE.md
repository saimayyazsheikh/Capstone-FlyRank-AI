# AI Assistant Rules

## Tech Stack
- **Environment**: Node.js (LTS)
- **Language**: JavaScript / TypeScript
- **Tools**: Git, npm/yarn

## Conventions
- **Commits**: Use Conventional Commits format (e.g., `feat:`, `fix:`, `chore:`, `docs:`).
- **Code Style**: Follow standard JavaScript clean code practices.
- **Documentation**: Keep README updated with setup and usage instructions.

## Project Rules (Learned from Foundations Drill)
1. **Accessibility First**: Always implement proper ARIA labels and accessibility attributes (`aria-invalid`, `role="alert"`) when building interactive UI components.
2. **Robust Validation**: Form submissions must always include client-side validation for required fields, format matching (e.g., emails), and robust loading states to prevent duplicate submissions.
3. **Test-Driven Verification**: Every UI component implementation must include a corresponding DOM test file (e.g., `*.test.jsx`) that verifies validation logic and edge cases before the task is considered complete.
