# CLAUDE.md — Integration Sync Panel

## Architecture Rules
- API calls ONLY in src/api/. No fetch() anywhere else.
- Business logic in hooks/. Pages are presentational.
- Types defined once in src/types/index.ts. No inline type definitions in components.
- No `any` types. Use `unknown` and narrow explicitly.
- Mock data ONLY in src/data/mock.ts. Never inline mock data in components.

## Component Rules
- All components use named exports (no default exports except pages).
- Props interfaces defined in the same file, above the component.
- No prop drilling beyond 2 levels — use context or pass handlers.

## State Rules
- Server state (API calls): TanStack Query only.
- Client/UI state: useState/useReducer in the nearest relevant component.
- Global app state (integrations list): IntegrationsContext only.

## Styling Rules
- Tailwind utility classes only. No inline styles except for dynamic values (logoColor).
- Design tokens defined in tailwind.config.js.
- shadcn/ui components for all base UI elements (Button, Badge, Skeleton, etc).
