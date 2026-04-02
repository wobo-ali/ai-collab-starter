# Coding Standards

## Naming

| Thing                    | Convention          | Example                         |
|--------------------------|---------------------|---------------------------------|
| Component files          | PascalCase          | `TodoItem.tsx`                  |
| Component functions      | PascalCase          | `function TodoItem(...)`        |
| Props interfaces         | `[Name]Props`       | `interface TodoItemProps`       |
| Type/interface files     | camelCase           | `todo.ts`                       |
| Utility function files   | camelCase           | `formatDate.ts`                 |
| Event handler functions  | `handle[Event]`     | `handleAdd`, `handleToggle`     |
| Callback props           | `on[Event]`         | `onAdd`, `onToggle`, `onDelete` |
| localStorage keys        | `todo-manager:[key]`| `todo-manager:todos`            |
| Constants                | SCREAMING_SNAKE     | `const STORAGE_KEY = ...`       |

## File Structure Within a Component File

```
1. React/library imports
2. Local type imports (from src/types/)
3. Local component imports (from ./OtherComponent)
4. Props interface (interface [Name]Props)
5. Component function
6. Default export
```

## Component Patterns

### Props interface placement
Always directly above the component function — never in a separate file unless shared across multiple components (in which case it belongs in `src/types/`).

### useState initializer for expensive reads
Pass a function reference (lazy initializer), not a function call:
```ts
// Correct: runs once
const [todos, setTodos] = useState<Todo[]>(loadFromStorage)

// Wrong: runs on every render
const [todos, setTodos] = useState<Todo[]>(loadFromStorage())
```

### Functional state updates
Always use the functional form when new state depends on previous state:
```ts
// Correct
setTodos((prev) => [...prev, newTodo])

// Avoid — may use stale closure
setTodos([...todos, newTodo])
```

## Import Order

1. React and react-dom (`import { useState } from 'react'`)
2. Third-party libraries
3. Local type imports (`import type { Todo } from '../types/todo'`)
4. Local component imports (`import TodoItem from './TodoItem'`)
5. Local utility imports

Use `import type` for type-only imports — they are erased at compile time.

## What NOT to do

- Do not use `any`. If you cannot type something, use `unknown` and narrow it.
- Do not use default exports for type files. Named exports only in `src/types/`.
- Do not nest ternaries more than one level deep in JSX — extract a variable.
- Do not call hooks inside conditions or loops.
- Do not use `as` type assertions to silence TypeScript errors. Fix the types.
