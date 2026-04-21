import { createContext, useContext, useState } from 'react';
import type { Integration } from '@/types';
import { INTEGRATIONS } from '@/data/mock';

interface IntegrationsContextValue {
  integrations: Integration[];
  updateIntegrationStatus: (id: string, updates: Partial<Integration>) => void;
}

export const IntegrationsContext = createContext<IntegrationsContextValue | null>(null);

export function useIntegrationsState(): IntegrationsContextValue {
  const [integrations, setIntegrations] = useState<Integration[]>(INTEGRATIONS);

  function updateIntegrationStatus(id: string, updates: Partial<Integration>): void {
    setIntegrations(prev =>
      prev.map(i => (i.id === id ? { ...i, ...updates } : i)),
    );
  }

  return { integrations, updateIntegrationStatus };
}

export function useIntegrations(): IntegrationsContextValue {
  const ctx = useContext(IntegrationsContext);
  if (!ctx) throw new Error('useIntegrations must be used within IntegrationsProvider');
  return ctx;
}
