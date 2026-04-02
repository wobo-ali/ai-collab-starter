# AGENTS.md — src/

## What lives here
All application source code. The three subdirectories are strictly separated by responsibility:

| Directory     | Owns state?    | Can import from          | Purpose                           |
|---------------|----------------|--------------------------|-----------------------------------|
| `types/`      | No             | nothing                  | Shared TypeScript interfaces      |
| `components/` | Local UI only  | `types/` only            | Presentational building blocks    |
| `pages/`      | Yes            | `types/`, `components/`  | Full page views, compose components |

## Import Conventions
- Always use relative imports (e.g. `../types/todo`, `./TodoItem`).
- No barrel files (`index.ts`) — import directly from the source file.
- Import order within a file: React first, then third-party, then local types, then local components.

## State Flow
State is owned exclusively in `pages/`. It flows DOWN as props into components. Events flow UP via callback props (`onAdd`, `onToggle`, `onDelete`). No component reaches up to set state directly.

```
Home (owns Todo[])
├── AddTodo    ← receives onAdd(title: string)
└── TodoList   ← receives todos, onToggle, onDelete
    └── TodoItem (per todo) ← receives todo, onToggle, onDelete
```

## File Naming
- Components and Pages: PascalCase (`TodoItem.tsx`)
- Types: camelCase (`todo.ts`)
- Utilities (if added): camelCase (`formatDate.ts`)

## When adding a new feature
1. Define any new types in `src/types/` first.
2. Build the component in `src/components/` with a typed props interface.
3. Wire it into the relevant page in `src/pages/`.
4. Never skip step 1 — untyped props are not acceptable.
