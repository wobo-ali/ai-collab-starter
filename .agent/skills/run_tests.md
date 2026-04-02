# Skill: Run Tests

## Current Status
No test suite has been configured yet. This skill is scaffolded for when tests are added.

## When You Add Tests

### Recommended setup
- Test runner: **Vitest** (shares Vite config, zero extra configuration)
- Component testing: **@testing-library/react** + **@testing-library/user-event**

```bash
npm install -D vitest @testing-library/react @testing-library/user-event jsdom
```

Add to `vite.config.ts`:
```ts
test: {
  environment: 'jsdom',
  globals: true,
  setupFiles: './src/test/setup.ts',
}
```

Add to `package.json` scripts:
```json
"test": "vitest",
"test:run": "vitest run"
```

### Test file placement
- Component tests: `src/components/__tests__/ComponentName.test.tsx`
- Page integration tests: `src/pages/__tests__/PageName.test.tsx`

### What to test (priority order)
1. `Home.tsx` — handleAdd creates a todo with correct shape; handleToggle flips completed; handleDelete removes by id
2. `AddTodo.tsx` — does not call onAdd for empty/whitespace; calls onAdd with trimmed title; clears input after submit
3. `TodoList.tsx` — renders empty state when todos=[]; renders correct count of TodoItem
4. `TodoItem.tsx` — calls onToggle with correct id; calls onDelete with correct id

## Once Tests Exist — How to Run

```bash
# Watch mode (development)
npm test

# Single run (CI)
npm run test:run

# With coverage
npm run test:run -- --coverage
```
