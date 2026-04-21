import { type ReactElement, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { IntegrationsContext, useIntegrationsState } from '@/hooks/useIntegrations';
import IntegrationsList from '@/pages/IntegrationsList';
import IntegrationDetail from '@/pages/IntegrationDetail';
import SyncApproval from '@/pages/SyncApproval';
import ConflictResolution from '@/pages/ConflictResolution';
import SyncHistory from '@/pages/SyncHistory';
import VersionDiff from '@/pages/VersionDiff';

function IntegrationsProvider({ children }: { children: ReactNode }): ReactElement {
  const value = useIntegrationsState();
  return (
    <IntegrationsContext.Provider value={value}>
      {children}
    </IntegrationsContext.Provider>
  );
}

export default function App(): ReactElement {
  return (
    <IntegrationsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<IntegrationsList />} />
            <Route path="/integrations/:id" element={<IntegrationDetail />} />
            <Route path="/integrations/:id/sync" element={<SyncApproval />} />
            <Route path="/integrations/:id/conflicts" element={<ConflictResolution />} />
            <Route path="/integrations/:id/history" element={<SyncHistory />} />
            <Route path="/integrations/:id/history/:entryId/diff" element={<VersionDiff />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </IntegrationsProvider>
  );
}
