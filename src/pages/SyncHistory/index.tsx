import { type ReactElement, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { HistoryRow } from './HistoryRow';
import { useIntegrations } from '@/hooks/useIntegrations';
import { SYNC_HISTORY } from '@/data/mock';

export default function SyncHistory(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { integrations } = useIntegrations();

  const integration = integrations.find(i => i.id === id);
  const history = id ? (SYNC_HISTORY[id] ?? []) : [];

  const [expanded, setExpanded] = useState<Set<string>>(new Set(history[0] ? [history[0].id] : []));

  if (!integration) {
    return (
      <div className="text-center py-20 text-text-muted">
        Integration not found.{' '}
        <button className="text-accent underline" onClick={() => navigate('/')}>Go back</button>
      </div>
    );
  }

  function toggleExpand(entryId: string): void {
    setExpanded(prev => {
      const next = new Set(prev);
      next.has(entryId) ? next.delete(entryId) : next.add(entryId);
      return next;
    });
  }

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate(`/integrations/${id}`)}
        className="inline-flex items-center gap-1.5 text-text-muted text-[13px] font-medium mb-5 bg-none border-none cursor-pointer hover:text-text-primary transition-colors"
      >
        <ArrowLeft size={14} />
        Back to integration
      </button>

      <div className="flex items-start gap-3 mb-2">
        <IntegrationLogo integration={integration} size={36} />
        <div>
          <h1 className="text-[20px] font-bold tracking-tight">{integration.name} — Sync History</h1>
          <p className="text-text-muted text-[13px] mt-[3px]">Track version changes and sync events over time</p>
        </div>
      </div>

      <div className="h-px bg-border my-5" />

      <div className="relative">
        <div className="absolute left-[18px] top-0 bottom-0 w-[2px] bg-border" />
        {history.map((entry, idx) => (
          <HistoryRow
            key={entry.id}
            entry={entry}
            isLatest={idx === 0}
            expanded={expanded.has(entry.id)}
            onToggle={() => toggleExpand(entry.id)}
          />
        ))}
      </div>
    </div>
  );
}
