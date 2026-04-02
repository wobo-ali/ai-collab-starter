# Todo Manager

A sample React + TypeScript todo application built with Vite. This project is intentionally kept minimal to showcase clean component patterns and an agent-optimized repository structure.

---

## Why Agent-Optimized Structure?

When an AI coding agent (Claude Code, GitHub Copilot, Cursor, etc.) is asked to make a change, the first thing it does is load context — it reads files to understand how the codebase works before writing a single line. If there is no structure to guide that, the agent loads whatever it can find, often missing critical constraints or repeating mistakes it has no record of.

This repo solves that with three ideas working together.

### 1. Progressive Context via `AGENTS.md` Files

Instead of one massive instruction file at the root (which agents either ignore or over-read), each directory has its own `AGENTS.md` with exactly the context relevant to that level.

```
AGENTS.md                  ← global rules, workflow, tech stack
src/AGENTS.md              ← import conventions, state flow diagram
src/components/AGENTS.md   ← component rules, table of existing components
src/pages/AGENTS.md        ← state ownership rules, localStorage conventions
```

**The benefit:** An agent editing `TodoItem.tsx` reads `src/components/AGENTS.md` — it gets the component rules and the existing component table. It does not have to parse the entire codebase to know what patterns are expected. Context is scoped, not dumped.

This also works for humans. A new engineer opening `src/components/` reads one short file and knows exactly what the rules are for that layer.

### 2. Reusable Skills via `.agent/skills/`

Common tasks that span multiple files — validating a PR, setting up tests, running lint — are written out as step-by-step checklists in `.agent/skills/`. An agent can be told "follow `validate_pr.md`" and it will execute the same checklist every time, consistently.

```
.agent/skills/validate_pr.md        ← pre-merge checklist
.agent/skills/run_tests.md          ← how to add and run tests
.agent/skills/lint_and_format.md    ← ESLint + Prettier setup and commands
.agent/skills/reflect_and_update.md ← how to update memory after a session
```

**The benefit:** You encode your team's process once. Every agent (and every engineer) follows the same steps. No drift, no forgotten checks.

### 3. Self-Improving Memory via `.agent/memory/`

This is the loop that makes the repo get smarter over time.

```
.agent/memory/mistakes.md   ← pitfalls specific to this codebase
.agent/memory/patterns.md   ← patterns that work and should be reused
```

---

## How Self-Learning Works

The self-improvement loop runs at the end of every meaningful session, triggered by `.agent/skills/reflect_and_update.md`. Here is the cycle:

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│   Agent makes a change                                      │
│         │                                                   │
│         ▼                                                   │
│   Agent runs reflect_and_update.md                         │
│         │                                                   │
│         ├── Did we establish a new pattern?                 │
│         │       └── YES → append to memory/patterns.md     │
│         │                                                   │
│         ├── Did we make or almost make a mistake?           │
│         │       └── YES → append to memory/mistakes.md     │
│         │                                                   │
│         └── Did structure change?                           │
│                 └── YES → update relevant AGENTS.md table  │
│                                                             │
│   Next session: agent reads memory files FIRST             │
│         │                                                   │
│         └── Already knows the pitfalls. Skips them.        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Concretely in this repo:**

`mistakes.md` already contains four entries written during initial setup — things like "never call `useState(loadFromStorage())` instead of `useState(loadFromStorage)`" and "always add `aria-label` to icon-only buttons." The next agent that opens this repo reads those entries before touching any code and avoids those mistakes from the start.

`patterns.md` already contains five entries — things like "pass the full `Todo` object to `TodoItem`, not individual fields" and "empty state belongs in `TodoList`, not in `Home`." These entries prevent an agent from inventing a different approach and breaking consistency.

Over time, as engineers and agents work in the repo:
- Mistakes that recur get documented so they stop recurring
- Patterns that prove effective get documented so they get reused
- AGENTS.md tables stay current as components and pages are added
- Skills get refined as the team's process matures

**The key insight:** The cost of writing a two-line memory entry after a session is near zero. The benefit — an agent in a future session that already knows your codebase's specific pitfalls — compounds over the life of the project.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Available Scripts

| Command           | Description                               |
|-------------------|-------------------------------------------|
| `npm run dev`     | Start dev server with hot reload          |
| `npm run build`   | Type-check with tsc, then bundle          |
| `npm run preview` | Preview the production build locally      |

## Folder Structure

```
src/
├── types/        # Shared TypeScript interfaces — define types here first
├── components/   # Presentational components — receive props, emit events, no domain state
└── pages/        # Page components — own state, compose components
```

State lives in `src/pages/Home.tsx` and flows down as props. No global state manager. Persistence uses `localStorage`.

## Agent-Optimized Structure

This repo uses `AGENTS.md` files at every directory level and a `.agent/` directory to give AI coding agents the right context at the right time — without overloading the context window.

| Path | Purpose |
|------|---------|
| `AGENTS.md` | Root rules, workflow, key decisions |
| `src/AGENTS.md` | Import conventions, state flow, file naming |
| `src/components/AGENTS.md` | Component rules, existing component table |
| `src/pages/AGENTS.md` | Page rules, state ownership, localStorage conventions |
| `.agent/context/` | Architecture diagrams, tech stack, coding standards |
| `.agent/skills/` | Reusable task checklists (PR validation, testing, linting) |
| `.agent/memory/` | Accumulated patterns and known mistakes specific to this repo |

## Key Design Decisions

- **`useState(loadFromStorage)`** — lazy initializer runs storage read once at mount, not on every render
- **Full `Todo` object to `TodoItem`** — adding fields to `Todo` doesn't cascade prop changes across components
- **Empty state in `TodoList`** — the list component owns its own empty/non-empty presentation
- **Single `useEffect` for localStorage** — one sync point; new handlers auto-persist without extra code
- **`crypto.randomUUID()`** — no uuid dependency needed in modern browsers
