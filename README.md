# Portier — Web App Integration Sync Panel

A B2B SaaS frontend that manages bidirectional data synchronization between a platform and external services (Salesforce, HubSpot, Stripe, Slack, Zendesk, Intercom).

## Tech Stack

- **React 19** + **Vite** + **TypeScript** (strict mode)
- **Tailwind CSS v3** for styling
- **shadcn/ui** for base components (Button, Badge, Skeleton, Sonner)
- **TanStack Query v5** for server-state management
- **React Router v6** for navigation
- **Lucide React** for icons
- **date-fns** for timestamp formatting

## Running Locally

```bash
npm install && npm run dev
# Open http://localhost:5173
```

## Running with Docker

```bash
docker build -t portier-sync-panel .
docker run -p 3000:80 portier-sync-panel
# Open http://localhost:3000
```

## Assumptions

- Only the **Sync Now** button calls the real API; all other data is mocked to demonstrate UI completeness.
- **Conflict resolution data** is mocked because the API does not return conflict payloads.
- **Integration status updates** are optimistic (in-memory only, no persistence).
- The **VersionDiff view** uses a single shared mock dataset for all history entries.
- When the API call fails, the app falls back to mock data and navigates to the Sync Approval page so the review flow can still be demonstrated.

## Design Decisions

- **API layer isolated to `src/api/`** — single file responsible for all network calls, error classification (`SyncApiError`), and response typing. No `fetch()` calls exist outside this file.
- **IntegrationsContext holds the single source of truth** for integration state; status updates after sync/merge flow through context so all views stay consistent without prop drilling.
- **Individual pages are intentionally kept thin** — business logic lives in hooks (`useSync`, `useIntegrations`), not components. Pages receive data via context and route params.
- **TanStack Query used for the sync mutation** to get loading/error/success states without manual `useState` juggling. `useMutation` cleanly separates the async operation from UI state.
- **SyncApproval receives API response via React Router `state`** (navigate with state, read with `useLocation`) — keeps the page navigable via the back button while avoiding global state pollution.
