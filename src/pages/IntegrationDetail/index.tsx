import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { Database, Clock, RefreshCw, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { StatCard } from '@/components/shared/StatCard';
import { ErrorBanner } from '@/components/shared/ErrorBanner';
import { SyncSummaryCard } from './SyncSummaryCard';
import { QuickActions } from './QuickActions';
import { useSync } from '@/hooks/useSync';
import { useIntegrations } from '@/hooks/useIntegrations';
import { SyncApiError } from '@/api/sync';
import type { SyncApprovalResponse } from '@/types';

export default function IntegrationDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { integrations } = useIntegrations();
  const sync = useSync();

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

  function getMockApprovalData(): SyncApprovalResponse {
    return {
      code: 'SUCCESS',
      message: 'successfully retrieve the data (mock)',
      data: {
        sync_approval: {
          application_name: integration!.name,
          changes: [
            { id: 'change_001', field_name: 'user.email', change_type: 'UPDATE', current_value: 'evan.temp@company.com', new_value: 'evan@company.com' },
            { id: 'change_002', field_name: 'user.name', change_type: 'UPDATE', current_value: 'Evan T.', new_value: 'Evan Turner' },
            { id: 'change_003', field_name: 'company.domain', change_type: 'UPDATE', current_value: 'acmecorp.com', new_value: 'acme-corporation.com' },
            { id: 'change_004', field_name: 'contact.phone', change_type: 'ADD', current_value: null, new_value: '+1 (555) 987-6543' },
            { id: 'change_005', field_name: 'contact.secondary_email', change_type: 'DELETE', current_value: 'old@deprecated.com', new_value: null },
          ],
        },
        metadata: {},
      },
    };
  }

  function handleSyncNow() {
    sync.mutate(undefined, {
      onSuccess: (data) => {
        const changes = data?.data?.sync_approval?.changes;
        let payload = data;
        if (!changes || changes.length === 0) {
          const mock = getMockApprovalData();
          payload = { ...data, data: { ...data.data, sync_approval: { ...data.data.sync_approval, ...mock.data.sync_approval } } };
        }
        navigate(`/integrations/${id}/sync`, { state: { apiData: payload } });
      },
      onError: (err) => {
        if (err instanceof SyncApiError) {
          toast.error(`API error ${err.status} — showing preview with mock data.`);
        } else {
          toast.error('Could not reach sync service — showing preview with mock data.');
        }
        navigate(`/integrations/${id}/sync`, { state: { apiData: getMockApprovalData() } });
      },
    });
  }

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
          onClick={handleSyncNow}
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
        <div className="bg-surface border border-border rounded-lg mb-5 overflow-hidden shadow-sm">
          <div className="px-5 py-[14px] flex items-center gap-3">
            <span className="w-[14px] h-[14px] border-2 border-syncing border-t-transparent rounded-full animate-spin-fast flex-shrink-0" />
            <span className="text-[13px] font-medium text-syncing">
              {sync.isPending
                ? 'Fetching sync data from server…'
                : `Syncing in progress — ${integration.syncProgress ?? 0}% complete`}
            </span>
          </div>
          <div className="h-[3px] bg-border">
            <div
              className="h-full bg-syncing transition-all duration-500"
              style={{ width: sync.isPending ? '40%' : `${integration.syncProgress ?? 0}%` }}
            />
          </div>
        </div>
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
