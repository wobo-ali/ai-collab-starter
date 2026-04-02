# AGENTS.md — Root

## Project Purpose
This is a sample React + TypeScript Todo Manager built with Vite. It exists to showcase clean component patterns and demonstrate an agent-optimized repository structure for a development team.

## Tech Stack (quick reference)
- React 18, TypeScript 5, Vite 5
- No router, no global state library
- localStorage for persistence
- Full details in `.agent/context/tech_stack.md`

## Repository Rules (always follow these)
1. Never import from a child directory into a parent (e.g., do not import a `pages/` type into `components/`).
2. All shared TypeScript types live in `src/types/`. Never define prop-specific types in the same file as a component (put them just above the component as an `interface`, not in `types/`).
3. Components are presentational. Pages own state. No exceptions.
4. All component files use PascalCase. All utility/helper files use camelCase.
5. Every PR must pass the checklist in `.agent/skills/validate_pr.md` before merge.

## Workflow for Agents
1. Before making changes, read the relevant `AGENTS.md` for the subdirectory you are editing.
2. Read `.agent/context/architecture.md` to understand data flow before touching state.
3. After completing a task, run `.agent/skills/reflect_and_update.md` to update memory files.
4. When asked to validate a PR, follow `.agent/skills/validate_pr.md` exactly.
5. When asked to lint or format, follow `.agent/skills/lint_and_format.md`.

## Key Decisions
- No test suite yet. When adding tests, read `.agent/skills/run_tests.md` first.
- `vite.config.ts` has no path aliases. If you add `@/` aliases, update `tsconfig.json` paths AND `vite.config.ts` resolve.alias simultaneously.
- Do not add a router until there are at least two pages.

## Context Files
- Architecture: `.agent/context/architecture.md`
- Coding standards: `.agent/context/coding_standards.md`
- Tech stack: `.agent/context/tech_stack.md`
