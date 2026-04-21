import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useSync } from './useSync';
import { SyncApiError } from '@/api/sync';

interface SyncNowResult {
  trigger: () => void;
  isPending: boolean;
  isError: boolean;
  error: Error | null;
}

export function useSyncNow(integrationId: string): SyncNowResult {
  const navigate = useNavigate();
  const sync = useSync();

  function trigger(): void {
    sync.mutate(integrationId, {
      onSuccess: (data) => {
        navigate(`/integrations/${integrationId}/sync`, { state: { apiData: data } });
      },
      onError: (err) => {
        if (err instanceof SyncApiError) {
          toast.error(`Sync failed (${err.status}): ${err.message}`);
        } else {
          toast.error('Could not reach sync service. Please try again.');
        }
      },
    });
  }

  return {
    trigger,
    isPending: sync.isPending,
    isError: sync.isError,
    error: sync.error,
  };
}
