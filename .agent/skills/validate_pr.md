# Skill: Validate PR

Use this checklist when reviewing or self-reviewing a pull request in this repository.

## Pre-merge Checklist

### TypeScript
- [ ] `tsc --noEmit` passes with zero errors
- [ ] No use of `any` (explicit or implicit)
- [ ] No `@ts-ignore` or `@ts-expect-error` comments added without explanation
- [ ] New types are in `src/types/todo.ts` (if shared) or as `[Name]Props` interface (if component-specific)

### Component Rules
- [ ] Components do not own domain state (`Todo[]` or equivalent)
- [ ] Every new component has a `[Name]Props` interface directly above the function
- [ ] Every interactive element without visible text has an `aria-label`
- [ ] No business logic (ID generation, localStorage access) inside components

### State and Data Flow
- [ ] State mutations use functional updater form (`prev => ...`)
- [ ] `localStorage` reads use the lazy initializer pattern (`useState(loadFromStorage)`)
- [ ] No new `localStorage` keys introduced without the `todo-manager:` prefix
- [ ] `useEffect` dependencies array is correct (no missing or unnecessary deps)

### Code Quality
- [ ] No unused imports or variables
- [ ] No commented-out code left in the diff
- [ ] Import order follows `.agent/context/coding_standards.md`
- [ ] Event handler props are named `on[Event]`, internal handlers are named `handle[Event]`

### File Structure
- [ ] New component files are PascalCase and in `src/components/`
- [ ] New page files are in `src/pages/` and own their state
- [ ] No barrel `index.ts` files introduced

### Documentation
- [ ] If a new component was added, the table in `src/components/AGENTS.md` was updated
- [ ] If a new page was added, the table in `src/pages/AGENTS.md` was updated
- [ ] If a new architectural decision was made, `.agent/context/architecture.md` was updated

### After Review
- [ ] Run `.agent/skills/reflect_and_update.md` to record any new patterns or mistakes
