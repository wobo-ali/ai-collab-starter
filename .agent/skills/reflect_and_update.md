# Skill: Reflect and Update Memory

Run this skill at the end of any meaningful coding session or after completing a PR. Its purpose is to keep `.agent/memory/` accurate and growing.

## When to run this
- After merging a PR
- After spending more than 30 minutes in the codebase
- After encountering a bug that took more than one attempt to fix
- After making an architectural decision

## Steps

### 1. Review what changed
```bash
git diff main --name-only
```

### 2. Identify new patterns
Ask yourself: "Did I establish a pattern that should be reused?"
- A new way to structure a component?
- A useful TypeScript utility type pattern?
- A hook composition pattern?

If yes → add an entry to `.agent/memory/patterns.md` following the existing format.

### 3. Identify mistakes or near-misses
Ask yourself: "Did I make a mistake, or almost make one, that could trip up a future agent?"
- A TypeScript error that was non-obvious to fix?
- A React pitfall (stale closure, missing dep, wrong initializer form)?
- A file placed in the wrong directory?

If yes → add an entry to `.agent/memory/mistakes.md` following the existing format.

### 4. Update AGENTS.md tables (if applicable)
- New component added → update table in `src/components/AGENTS.md`
- New page added → update table in `src/pages/AGENTS.md`
- Architecture changed → update `.agent/context/architecture.md`

### 5. Commit memory updates separately
```bash
git add .agent/memory/ src/components/AGENTS.md src/pages/AGENTS.md
git commit -m "docs: update agent memory after [feature name]"
```
