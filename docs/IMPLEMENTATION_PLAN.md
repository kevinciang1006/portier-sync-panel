# Portier Sync Panel — Implementation Plan

## Overview

A read-only sync management panel that connects to the Portier API, lets operators review pending sync changes, resolve field-level conflicts, and browse sync history with version diffs.

---

## Tech Stack

| Concern | Choice | Rationale |
|---|---|---|
| Framework | React 19 + TypeScript 6 | Latest stable; `use()`, `useTransition`, `useOptimistic` available |
| Build | Vite 8 | Fast HMR; native ESM |
| Styling | Tailwind v4 (CSS-first) | No `tailwind.config.ts`; tokens in `src/index.css` `@theme {}` block |
| Server state | TanStack Query v5 | `useMutation` for sync trigger; cache/loading/error handled |
| Routing | React Router v7 | File-based pages in `src/pages/` |
| UI primitives | shadcn/ui (Radix + CVA) | Accessible; unstyled base; matches our token system |
| Testing | Vitest + Testing Library | Co-located with Vite; jsdom environment |

---

## Architecture Decisions

### ADR-001: Tailwind v4 CSS-First Config
Tailwind v4 removes `tailwind.config.ts`. All design tokens live in `src/index.css` inside `@theme {}`. Base styles must be in `@layer base {}` to avoid cascade conflicts with `@layer utilities`.

### ADR-002: No Mock Service Worker
Mock data lives in `src/data/mock.ts` (static objects). Real API calls go to `https://portier-takehometest.onrender.com`. No MSW — tests that need API behaviour mock `fetch` directly or import mock data.

### ADR-003: Single API File
All `fetch()` calls live in `src/api/sync.ts`. The base URL is read from `VITE_SYNC_API_BASE` env var (`.env` file, not committed). `SyncApiError` carries `status` and `code` for typed error handling in the UI.

### ADR-004: Context for Global State Only
`IntegrationsContext` holds the integrations list and `updateIntegrationStatus`. All other state is local to the component or managed by TanStack Query. No Redux, no Zustand.

### ADR-005: Page Components Under 150 Lines
Each route has an `index.tsx` entry ≤150 lines. Larger pages extract named sub-components into the same directory (e.g. `ChangesReviewPanel`, `ConflictToolbar`).

---

## Route Map

```
/                                     IntegrationsList
/integrations/:id                     IntegrationDetail
/integrations/:id/sync                SyncApproval
/integrations/:id/conflicts           ConflictResolution
/integrations/:id/history             SyncHistory
/integrations/:id/history/:entryId/diff  VersionDiff
```

---

## Data Flow

```
User action
  → page component (presentational)
    → hook (useSync / useIntegrations)
      → api/sync.ts (fetch)
        → Portier API (VITE_SYNC_API_BASE)
      ← SyncApprovalResponse | SyncApiError
    ← TanStack Query mutation state
  ← rendered UI (loading / success / error)
```

---

## Testing Strategy

- **Unit tests**: hooks and utility functions — mock `fetch`, test state transitions
- **Component tests**: render with Testing Library; assert on visible text/roles, not implementation
- **No snapshot tests**: they break too easily and don't describe behaviour
- **TDD workflow**: write failing test → implement minimum code → green → refactor

Test files live next to the code they test: `src/hooks/useSync.test.ts`, `src/api/sync.test.ts`.

---

## Open Items

- [ ] Add `VITE_SYNC_API_BASE` to CI/CD environment secrets
- [ ] Decide on token rename scheme (see design system discussion)
- [ ] Write first unit test for `triggerSync` to validate TDD workflow
