import type { ReactElement } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Database, Clock, RefreshCw, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { StatCard } from '@/components/shared/StatCard';
import { ErrorBanner } from '@/components/shared/ErrorBanner';
import { SyncSummaryCard } from './SyncSummaryCard';
import { QuickActions } from './QuickActions';
import { SyncProgressBanner } from './SyncProgressBanner';
import { useSyncNow } from '@/hooks/useSyncNow';
import { useIntegrations } from '@/hooks/useIntegrations';
import { SyncApiError } from '@/api/sync';

export default function IntegrationDetail(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { integrations } = useIntegrations();
  const sync = useSyncNow(id ?? '');

  const integration = integrations.find(i => i.id === id);

  if (!integration) {
    return (
      <div className="text-center py-20 text-text-muted">
        Integration not found.{' '}
        <button className="text-accent underline" onClick={() => navigate('/')}>Go back</button>
      </div>
    );
  }

  const isConflict = integration.status === 'conflict';
  const isError = integration.status === 'error';
  const isSyncing = integration.status === 'syncing' || sync.isPending;

  return (
    <div className="animate-fade-in">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-text-muted text-[13px] font-medium mb-5 bg-none border-none cursor-pointer hover:text-text-primary transition-colors"
      >
        <ArrowLeft size={14} />
        Back to integrations
      </button>

      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div className="flex items-center gap-[14px]">
          <IntegrationLogo integration={integration} size={48} />
          <div>
            <h1 className="text-[24px] font-bold tracking-tight">{integration.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <StatusBadge status={integration.status} />
              <span className="font-mono text-[12px] text-text-muted bg-bg px-[7px] py-[2px] rounded border border-border">
                {integration.version}
              </span>
              <span className="text-[12px] text-text-muted">{integration.category}</span>
            </div>
          </div>
        </div>
        <Button
          size="lg"
          onClick={sync.trigger}
          disabled={isSyncing}
          className="bg-text-primary text-white hover:bg-text-primary/90 text-[14px] font-semibold gap-2"
        >
          {sync.isPending ? (
            <>
              <span className="w-[13px] h-[13px] border-2 border-white border-t-transparent rounded-full animate-spin-fast" />
              Syncing…
            </>
          ) : (
            <>
              <RefreshCw size={14} />
              Sync Now
            </>
          )}
        </Button>
      </div>

      {isConflict && (
        <div className="bg-conflict-bg border border-conflict-border rounded-md p-4 mb-5 flex items-start gap-3">
          <span className="text-conflict font-bold text-[15px] mt-0.5">⚠</span>
          <div className="flex-1">
            <div className="font-semibold text-conflict text-[13px]">Conflict Detected</div>
            <div className="text-text-secondary text-[13px] mt-0.5">
              This integration has {integration.conflictCount} conflicting fields that require your attention.
            </div>
            <button
              onClick={() => navigate(`/integrations/${id}/conflicts`)}
              className="mt-2 bg-none border-none cursor-pointer text-conflict font-semibold text-[13px] p-0 underline"
            >
              Resolve Conflicts →
            </button>
          </div>
        </div>
      )}

      {isError && (
        <ErrorBanner
          status={parseInt(integration.errorCode ?? '500', 10)}
          message={integration.errorMessage ?? 'An error occurred during the last sync.'}
        />
      )}

      {sync.isError && sync.error instanceof SyncApiError && (
        <ErrorBanner status={sync.error.status} message={sync.error.message} />
      )}

      {isSyncing && (
        <SyncProgressBanner
          progress={integration.syncProgress}
          isPendingFetch={sync.isPending}
        />
      )}

      <div className="flex gap-3 mb-5 flex-wrap">
        <StatCard
          icon={Database}
          label="Total Records"
          value={integration.totalRecords.toLocaleString()}
        />
        <StatCard
          icon={Clock}
          label="Last Sync Duration"
          value={integration.lastSyncDuration}
        />
        <StatCard
          icon={RefreshCw}
          label="Last Synced"
          value={format(new Date(integration.lastSynced), 'h:mm a')}
          subValue={format(new Date(integration.lastSynced), 'MMM d, yyyy')}
        />
      </div>

      <SyncSummaryCard integration={integration} />
      <QuickActions integration={integration} />
    </div>
  );
}
