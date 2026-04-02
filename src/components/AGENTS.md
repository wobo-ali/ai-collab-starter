# AGENTS.md — src/components/

## Component Rules (non-negotiable)

1. **No state for domain data.** Components may use `useState` only for ephemeral UI state (e.g., input value in `AddTodo`). They never hold `Todo[]` or any domain data.

2. **Props interface is always named `[ComponentName]Props` and declared directly above the function.** Example: `interface TodoItemProps { ... }` directly above `function TodoItem`.

3. **No business logic.** Components transform data for display and emit events. They do not generate IDs, call `localStorage`, or make decisions about domain data. That belongs in pages.

4. **Every interactive element has an `aria-label`** if its purpose is not clear from visible text alone. Checkbox and icon-only buttons must always have one.

5. **Default export only.** No named exports from component files. Consumers import as: `import TodoItem from './TodoItem'`.

6. **No index.ts barrel.** Import components directly from their file.

## Naming Conventions
- File name matches component name exactly (case-sensitive).
- PascalCase always: `TodoItem.tsx`, not `todoItem.tsx` or `todo-item.tsx`.

## Existing Components

| File           | Props In                                      | Events Out                          | Notes                           |
|----------------|-----------------------------------------------|-------------------------------------|---------------------------------|
| `AddTodo.tsx`  | `onAdd: (title: string) => void`              | calls `onAdd` on valid submit       | Owns input state locally        |
| `TodoItem.tsx` | `todo: Todo`, `onToggle`, `onDelete`          | calls with `todo.id`                | Full Todo object, not individual fields |
| `TodoList.tsx` | `todos: Todo[]`, `onToggle`, `onDelete`       | passes through to TodoItem          | Handles empty state             |

## Adding a new component
1. Create `NewComponent.tsx` with `interface NewComponentProps` directly above the function.
2. Keep props flat — avoid deeply nested prop objects.
3. Update the table above.
4. Document any local state it uses in a comment at the top of the function.
