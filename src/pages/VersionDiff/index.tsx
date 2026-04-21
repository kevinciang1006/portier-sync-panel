import type { ReactElement } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, PlusCircle, Edit2, Trash2, Hash } from 'lucide-react';
import { StatCard } from '@/components/shared/StatCard';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { DiffRow } from './DiffRow';
import { useIntegrations } from '@/hooks/useIntegrations';
import { VERSION_DIFF } from '@/data/mock';

export default function VersionDiff(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { integrations } = useIntegrations();

  const integration = integrations.find(i => i.id === id);
  const diff = VERSION_DIFF;

  if (!integration) {
    return (
      <div className="text-center py-20 text-text-muted">
        Integration not found.{' '}
        <button className="text-accent underline" onClick={() => navigate('/')}>Go back</button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate(`/integrations/${id}/history`)}
        className="inline-flex items-center gap-1.5 text-text-muted text-[13px] font-medium mb-5 bg-none border-none cursor-pointer hover:text-text-primary transition-colors"
      >
        <ArrowLeft size={14} />
        Back to history
      </button>

      <div className="flex items-start gap-3 mb-6">
        <IntegrationLogo integration={integration} size={36} />
        <div>
          <h1 className="text-[20px] font-bold tracking-tight">
            {integration.name} — Version Changes
          </h1>
          <p className="text-text-muted text-[13px] mt-[3px]">
            View changes from{' '}
            <span className="font-mono">{diff.fromVersion}</span>
            {' → '}
            <span className="font-mono">{diff.toVersion}</span>
          </p>
        </div>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <StatCard icon={PlusCircle} label="Added"    value={String(diff.added)}        />
        <StatCard icon={Edit2}      label="Updated"  value={String(diff.updated)}      />
        <StatCard icon={Trash2}     label="Deleted"  value={String(diff.deleted)}      />
        <StatCard icon={Hash}       label="Total Changes" value={String(diff.totalChanges)} />
      </div>

      <div className="font-semibold text-[14px] mb-3">Change Details</div>
      <div className="flex flex-col gap-[10px]">
        {diff.changes.map(entry => (
          <DiffRow key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}
