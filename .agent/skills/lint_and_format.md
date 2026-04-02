# Skill: Lint and Format

## Current Status
ESLint and Prettier are not yet configured. This skill documents how to add them and what to run once they exist.

## Adding ESLint (Vite-compatible flat config)

```bash
npm install -D eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh
```

Create `eslint.config.js`:
```js
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': 'warn',
    },
  }
)
```

Add to `package.json` scripts:
```json
"lint": "eslint src --max-warnings 0"
```

## Adding Prettier

```bash
npm install -D prettier eslint-config-prettier
```

Create `.prettierrc`:
```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

Add to `package.json` scripts:
```json
"format": "prettier --write src/",
"format:check": "prettier --check src/"
```

## Once Configured — Commands to Run

```bash
# Lint (zero warnings policy)
npm run lint

# Auto-fix lint issues
npx eslint src --fix

# Format all source files
npm run format

# Check formatting without writing (CI)
npm run format:check
```

## In a PR validation context
Run in this order:
1. `npm run format:check` — fail fast on formatting
2. `npm run lint` — catch rule violations
3. `tsc --noEmit` — catch type errors
