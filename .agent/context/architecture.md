# Architecture

## Component Tree

```
App
└── Home (src/pages/Home.tsx)
    ├── AddTodo (src/components/AddTodo.tsx)
    └── TodoList (src/components/TodoList.tsx)
        └── TodoItem × N (src/components/TodoItem.tsx)
```

## State Ownership

All domain state (`todos: Todo[]`) lives in `Home`. No other component holds domain state.

```
Home
│  useState<Todo[]>  ←  lazy initializer reads from localStorage on first render
│  useEffect         →  writes to localStorage on every todos change
│
├── AddTodo
│     owns: title: string (ephemeral input state only)
│     emits: onAdd(title: string)
│
└── TodoList
      owns: nothing
      receives: todos[], onToggle(id), onDelete(id)
      └── TodoItem × N
            owns: nothing
            receives: todo, onToggle(id), onDelete(id)
```

## Data Flow

1. User types in `AddTodo` input → local `title` state updates
2. User submits form → `onAdd(trimmedTitle)` fires
3. `Home.handleAdd` creates a new `Todo` with `crypto.randomUUID()` and `new Date().toISOString()`
4. `setTodos(prev => [newTodo, ...prev])` prepends the todo (newest first)
5. `useEffect` detects `todos` change → `localStorage.setItem(...)`
6. React re-renders `TodoList` with the updated array

Toggle and delete follow the same pattern: event bubbles up to `Home`, state updates, React re-renders.

## Persistence

- Storage: `window.localStorage`
- Key: `todo-manager:todos`
- Format: JSON-serialized `Todo[]`
- Read: once, as lazy `useState` initializer (`useState(loadFromStorage)`)
- Write: via `useEffect(() => { saveToStorage(todos) }, [todos])`
- Error handling: `loadFromStorage` catches JSON.parse errors and returns `[]`

## Extension Points

| If you need to add…          | Where to change                                        |
|------------------------------|--------------------------------------------------------|
| New field on Todo             | `src/types/todo.ts` first, then consumers             |
| Filtering (active/done)       | Filter in `Home`, pass filtered array to `TodoList`   |
| Edit in place                 | Add `onEdit(id, title)` handler to `Home`, pass down  |
| Multiple pages                | Add React Router to `App.tsx`, lift shared state      |
| Global theme                  | Add a Context provider in `App.tsx`                   |
