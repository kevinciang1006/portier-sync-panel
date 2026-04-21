# CLAUDE.md — Integration Sync Panel

## Skills & Plugins
On every task in this project, automatically apply the following installed skills and plugins:
- **react-best-practices** — enforce React 19 patterns, hooks rules, component design
- **frontend-design** — enforce visual consistency, spacing, typography, accessible color contrast
- **orbs-superpowers** — apply any available orb enhancements for code generation
- **code-review** — review every file you generate or modify for correctness, clarity, and maintainability
- **code-simplifier** — prefer simpler implementations; delete code rather than add it when possible
- **claude-md-management** — keep this CLAUDE.md up to date when architectural decisions change

Do not skip these even if the task seems small. If a skill is not available in the current session, note it and proceed without it.

---

## Architecture Rules

- API calls ONLY in `src/api/`. No `fetch()` anywhere else in the codebase.
- Business logic lives in `src/hooks/`. Pages and components are presentational — they call hooks, they do not contain logic.
- Types defined once in `src/types/index.ts`. No inline type definitions in components.
- No `any` types anywhere. Use `unknown` and narrow explicitly.
- Mock data ONLY in `src/data/mock.ts`. Never inline mock data in components or hooks.
- No `localStorage` usage anywhere.

---

## Component Rules

- All components use **named exports**. No default exports except page-level index.tsx files.
- Props interfaces defined in the same file, directly above the component that uses them.
- No prop drilling beyond 2 levels — use context or lift state appropriately.
- Every component has a single, clear responsibility. If a component is doing two things, split it.
- Avoid premature abstraction — only extract a shared component when the pattern appears 3+ times.

---

## React Rules

- Use React 19 patterns: `use()`, `useTransition`, `useOptimistic` where appropriate.
- No class components.
- `useEffect` only for synchronizing with external systems. Not for deriving state.
- Derived state should be computed inline or with `useMemo`, not stored in `useState`.
- Event handlers should be defined inside the component that owns the state they modify.

---

## State Rules

- **Server state** (API calls, mutations): TanStack Query only — `useQuery`, `useMutation`.
- **Client/UI state**: `useState` or `useReducer` in the nearest relevant component.
- **Global app state** (integrations list, status updates): `IntegrationsContext` only.
- Never duplicate state — if two components need the same data, lift it or use context.

---

## TypeScript Rules

- Strict mode is on. Every function parameter and return value must be typed.
- No `as` type assertions unless absolutely necessary — add a comment explaining why.
- Prefer discriminated unions over boolean flags for multi-state UI (e.g. `status: 'idle' | 'loading' | 'success' | 'error'`).
- API response types must match actual API shape. Do not widen types to avoid errors.

---

## Styling Rules

- Tailwind utility classes only. No inline styles except for truly dynamic values (e.g. brand colors from data).
- Design tokens defined in `src/index.css` inside `@theme {}` — do not hardcode hex values in components. (`tailwind.config.ts` does not exist; Tailwind v4 is CSS-first.)
- Base styles (body, #root, scrollbar) must be inside `@layer base {}` to avoid cascade conflicts with Tailwind's `@layer utilities`.
- Use shadcn/ui components for all base UI elements (Button, Badge, Skeleton, Separator, Sonner).
- No custom CSS files unless Tailwind cannot achieve the effect.
- Maintain consistent spacing scale: use Tailwind's default scale (4, 6, 8, 12, 16, 24...).

---

## Error Handling Rules

- Every API call must handle: loading state, success state, and error state.
- Error messages must be user-friendly — no raw error objects or stack traces in the UI.
- Distinguish between 4xx (config/auth error), 500 (server error), 502 (gateway/integration down).
- Empty states must be handled for every list or table view.

---

## File Naming & Structure

```
src/
  api/          # fetch calls only
  components/
    layout/     # Sidebar, AppLayout
    shared/     # StatusBadge, IntegrationLogo, StatCard, ErrorBanner
    ui/         # shadcn/ui auto-generated
  data/         # mock.ts only
  hooks/        # useSync, useIntegrations
  pages/        # one directory per route, index.tsx as entry
  types/        # index.ts only
  lib/          # utils.ts (cn, formatters)
```

---

## Testing Conventions

Run tests: `npm test` (vitest, jsdom environment, globals enabled).
Test files live next to the code they test: `src/hooks/useSync.test.ts`, `src/api/sync.test.ts`.

### TDD Workflow
- Write a failing test BEFORE writing implementation code.
- Tests should fail initially — if they pass before implementation exists, the test is wrong.
- Only after the test is written, implement the minimum code to make it pass, then refactor.

### Test Rules
- Use AAA pattern: Arrange → Act → Assert.
- One assertion per test when possible; name tests as behaviour: `returns empty list when no integrations`.
- No snapshot tests — they break too easily and don't describe behaviour.
- Mock `fetch` directly (`vi.fn()`) for API tests. Do not mock TanStack Query internals.
- Component tests: assert on visible text and ARIA roles, not implementation details.

---

## Code Quality Standards

- No commented-out code in committed files.
- No TODO comments — either implement it or remove it.
- Function names must describe what they do: `handleApproveSync` not `handleClick`.
- Boolean props should be named with `is`, `has`, or `should`: `isLoading`, `hasConflicts`, `shouldShowBanner`.
- Magic numbers must be extracted to named constants.
- Keep components under 150 lines. If longer, extract sub-components.
