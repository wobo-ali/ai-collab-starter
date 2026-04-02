# Tech Stack

## Versions (as of project creation: 2026-04-01)

| Package               | Version | Role                                        |
|-----------------------|---------|---------------------------------------------|
| react                 | 18.3.1  | UI rendering                                |
| react-dom             | 18.3.1  | DOM renderer                                |
| typescript            | 5.6.3   | Static typing                               |
| vite                  | 5.4.10  | Dev server, bundler                         |
| @vitejs/plugin-react  | 4.3.4   | Vite plugin for JSX transform + Fast Refresh|
| @types/react          | 18.3.1  | React TypeScript type definitions           |
| @types/react-dom      | 18.3.1  | ReactDOM TypeScript type definitions        |

## Why Vite
- Near-instant dev server startup (native ESM, no bundling on start)
- Fast HMR via `@vitejs/plugin-react` (React Fast Refresh)
- `vite build` produces an optimized Rollup bundle for production
- No webpack config to maintain

## TypeScript Strictness
`strict: true` in `tsconfig.json` enables:
- `strictNullChecks` — null/undefined must be handled explicitly
- `strictFunctionTypes` — function parameter types checked contravariantly
- `noImplicitAny` — no implicit `any` types allowed

Additionally enabled:
- `noUnusedLocals` — unused variables are errors
- `noUnusedParameters` — unused function parameters are errors
- `noFallthroughCasesInSwitch` — accidental switch fallthrough is caught

## No Backend
Persistence uses `localStorage`. If a backend is added later:
1. Replace `loadFromStorage`/`saveToStorage` in `Home.tsx` with API calls
2. Introduce `useEffect` with a fetch for initial load
3. Consider React Query or SWR for server state management

## No State Library
React's built-in `useState` and `useEffect` are sufficient for this scope. If state needs to be shared between multiple pages, use `useContext` + `useReducer` before reaching for Redux or Zustand. Document the decision in this file when that change is made.
