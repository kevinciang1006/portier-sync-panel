import { type ReactElement, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, PlusCircle, Edit2, Trash2, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { StatCard } from '@/components/shared/StatCard';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { ChangesReviewPanel } from './ChangesReviewPanel';
import { useIntegrations } from '@/hooks/useIntegrations';
import type { SyncApprovalResponse } from '@/types';

const SIMULATED_SYNC_DURATION_MS = 1200;

export default function SyncApproval(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { integrations, updateIntegrationStatus } = useIntegrations();

  const integration = integrations.find(i => i.id === id);
  // React Router location.state is typed as unknown; we know the shape from our navigation calls
  const apiData = (location.state as { apiData?: SyncApprovalResponse } | null)?.apiData;

  const changes = apiData?.data?.sync_approval?.changes ?? [];
  const appName = apiData?.data?.sync_approval?.application_name ?? integration?.name ?? '';
  const hasChanges = changes.length > 0;

  const [selectedChanges, setSelectedChanges] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    changes.forEach(c => { init[c.id] = true; });
    return init;
  });
  const [approving, setApproving] = useState(false);

  const selectedCount = Object.values(selectedChanges).filter(Boolean).length;

  const stats = {
    added: changes.filter(c => c.change_type === 'ADD').length,
    updated: changes.filter(c => c.change_type === 'UPDATE').length,
    deleted: changes.filter(c => c.change_type === 'DELETE').length,
  };

  if (!apiData || !integration) {
    return (
      <div className="text-center py-20 text-text-muted">
        No sync data available.{' '}
        <button className="text-accent underline" onClick={() => navigate(`/integrations/${id}`)}>
          Go back
        </button>
      </div>
    );
  }

  function toggleChange(changeId: string): void {
    setSelectedChanges(prev => ({ ...prev, [changeId]: !prev[changeId] }));
  }

  function selectAll(): void {
    const next: Record<string, boolean> = {};
    changes.forEach(c => { next[c.id] = true; });
    setSelectedChanges(next);
  }

  function deselectAll(): void {
    const next: Record<string, boolean> = {};
    changes.forEach(c => { next[c.id] = false; });
    setSelectedChanges(next);
  }

  async function handleApprove(): Promise<void> {
    setApproving(true);
    await new Promise(r => setTimeout(r, SIMULATED_SYNC_DURATION_MS));
    setApproving(false);
    updateIntegrationStatus(id!, { status: 'synced', lastSynced: new Date().toISOString() });
    toast.success(`${selectedCount} changes applied. Integration synced successfully.`);
    navigate(`/integrations/${id}`);
  }

  function handleDone(): void {
    navigate(`/integrations/${id}`);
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

      <div className="flex items-center gap-3 mb-6">
        <IntegrationLogo integration={integration} size={32} />
        <div>
          <h1 className="text-[22px] font-bold tracking-tight">{appName} — Review Sync Changes</h1>
          <p className="text-text-muted text-[13px] mt-0.5">Review and approve changes before they are applied to your system</p>
        </div>
      </div>

      <div className="bg-syncing-bg border border-syncing-border rounded-md p-[14px] mb-5 flex gap-[10px]">
        <span className="text-syncing text-[14px] flex-shrink-0">ℹ</span>
        <div>
          <div className="font-semibold text-syncing text-[13px]">Approval Required</div>
          <div className="text-[12px] text-text-secondary mt-0.5">
            This sync will update your integration. Please review all changes before approving.
          </div>
        </div>
      </div>

      <div className="flex gap-3 mb-5 flex-wrap">
        <StatCard icon={PlusCircle} label="Added"        value={String(stats.added)} />
        <StatCard icon={Edit2}      label="Updated"      value={String(stats.updated)} />
        <StatCard icon={Trash2}     label="Deleted"      value={String(stats.deleted)} />
        <StatCard icon={Clock}      label="Est. Duration" value="32s" />
      </div>

      {hasChanges ? (
        <ChangesReviewPanel
          changes={changes}
          selectedChanges={selectedChanges}
          selectedCount={selectedCount}
          approving={approving}
          onToggle={toggleChange}
          onSelectAll={selectAll}
          onDeselectAll={deselectAll}
          onApprove={handleApprove}
          onCancel={() => navigate(`/integrations/${id}`)}
        />
      ) : (
        <div className="flex flex-col items-center py-12 gap-4 text-center">
          <CheckCircle2 size={40} className="text-synced" />
          <div>
            <div className="font-semibold text-[15px]">No changes to review</div>
            <div className="text-text-muted text-[13px] mt-1">The integration is already up to date.</div>
          </div>
          <Button onClick={handleDone} className="bg-text-primary text-white hover:bg-text-primary/90 mt-2">
            Done
          </Button>
        </div>
      )}
    </div>
  );
}
