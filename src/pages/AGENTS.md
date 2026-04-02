# AGENTS.md — src/pages/

## Page Rules

Pages are the state owners of this application. A page file is allowed to:
- Declare and manage `useState` for domain data
- Read and write `localStorage`
- Import and compose components from `src/components/`
- Import types from `src/types/`
- Define helper functions scoped to the page (e.g., `loadFromStorage`)

A page file is NOT allowed to:
- Render raw HTML primitives for UI that should be a reusable component
- Import from other pages
- Define reusable component logic — if you find yourself copy-pasting JSX between pages, extract a component

## Existing Pages

| File       | State it owns    | Components it composes        |
|------------|------------------|-------------------------------|
| `Home.tsx` | `todos: Todo[]`  | `AddTodo`, `TodoList`         |

## Adding a new page
1. Create the file as `NewPageName.tsx` in this directory.
2. Add an entry to the table above in this file.
3. If routing is needed (two or more pages exist), add React Router before wiring. Read the root `AGENTS.md` for the decision rule on when to add a router.
4. State shared between two pages must be lifted to `App.tsx` or a Context — do not pass state through the URL except for identifiers (IDs).

## localStorage key convention
All localStorage keys use the prefix `todo-manager:` to avoid collisions (e.g., `todo-manager:todos`). New keys must follow this pattern.
