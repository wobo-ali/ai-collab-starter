# Mistakes — Known Pitfalls in This Codebase

This file records mistakes that have been made (or nearly made) in this project. Consult it before making changes in the relevant areas.

---

## [2026-04-01] useState initializer called instead of passed

**Context:** `Home.tsx`, initial load from localStorage.

**Mistake:** Writing `useState(loadFromStorage())` instead of `useState(loadFromStorage)`.

**Effect:** `loadFromStorage` runs on every render, not just mount. localStorage is read on every state update.

**Correct pattern:**
```ts
// Pass the function reference — React calls it once as a lazy initializer
const [todos, setTodos] = useState<Todo[]>(loadFromStorage)
```

---

## [2026-04-01] Stale closure in state updater

**Context:** Any handler that updates state based on previous state.

**Mistake:** Writing `setTodos([...todos, newTodo])` inside a handler. If the handler fires twice in rapid succession, both reads of `todos` see the same stale value and one update is lost.

**Correct pattern:**
```ts
setTodos((prev) => [...prev, newTodo])
```

---

## [2026-04-01] Placing business logic in a component

**Context:** `TodoItem.tsx` or `AddTodo.tsx`.

**Mistake:** Generating a UUID or writing to localStorage inside a component. Components are for rendering and event delegation only.

**Rule:** If it writes to storage, generates an ID, or makes a domain decision, it belongs in a page (`src/pages/`) — not a component.

---

## [2026-04-01] Forgetting aria-label on icon-only buttons

**Context:** `TodoItem.tsx` delete button (renders `✕`, no visible text label).

**Mistake:** Omitting `aria-label` on the delete button makes it opaque to screen readers.

**Rule:** Any interactive element whose purpose cannot be determined from visible text alone must have an `aria-label`.
