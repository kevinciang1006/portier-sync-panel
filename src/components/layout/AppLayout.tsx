import type { ReactElement } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { useIntegrations } from '@/hooks/useIntegrations';

export function AppLayout(): ReactElement {
  const { integrations } = useIntegrations();

  return (
    <div className="flex min-h-screen">
      <Sidebar integrations={integrations} />
      <main className="flex-1 min-w-0 overflow-y-auto py-9 px-10 bg-bg">
        <Outlet />
      </main>
    </div>
  );
}
