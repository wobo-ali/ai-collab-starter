# Patterns — Established Conventions in This Codebase

This file records patterns that have proven effective and should be reused consistently.

---

## [2026-04-01] Lazy initializer for localStorage reads

**Where:** `src/pages/Home.tsx`

**Pattern:** Pass `loadFromStorage` (not `loadFromStorage()`) as the useState initializer. Wrap the read in try/catch returning `[]` on failure.

```ts
function loadFromStorage(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Todo[]) : []
  } catch {
    return []
  }
}

const [todos, setTodos] = useState<Todo[]>(loadFromStorage)
```

**Why:** Reads storage exactly once; handles parse errors gracefully; type-safe.

---

## [2026-04-01] useEffect for storage sync

**Where:** `src/pages/Home.tsx`

**Pattern:** A single `useEffect` with `[todos]` dependency syncs all state changes to localStorage.

```ts
useEffect(() => {
  saveToStorage(todos)
}, [todos])
```

**Why:** Single responsibility. New handlers automatically sync without extra code.

---

## [2026-04-01] Omit utility types for input shapes

**Where:** `src/types/todo.ts`

**Pattern:** Define `CreateTodoInput` as `Omit<Todo, 'id' | 'createdAt'>` rather than rewriting fields manually.

**Why:** When `Todo` gains a new field, `CreateTodoInput` updates automatically.

---

## [2026-04-01] Pass full Todo object to TodoItem

**Where:** `src/components/TodoItem.tsx`

**Pattern:** `TodoItem` receives `todo: Todo` rather than individual fields (`id`, `title`, `completed`).

**Why:** Adding fields to `Todo` only requires updating the render logic in `TodoItem`, not its props interface or all call sites.

---

## [2026-04-01] Empty state owned by the list component

**Where:** `src/components/TodoList.tsx`

**Pattern:** `TodoList` renders its own empty state message when `todos.length === 0`. `Home` does not conditionally render `<TodoList>`.

**Why:** The list is responsible for its own presence and absence. Pages stay clean.
