import type { ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { History, AlertTriangle, RefreshCw } from 'lucide-react';
import type { Integration } from '@/types';

interface QuickActionsProps {
  integration: Integration;
}

export function QuickActions({ integration }: QuickActionsProps): ReactElement {
  const navigate = useNavigate();

  return (
    <div className="bg-surface border border-border rounded-lg p-5 shadow-sm">
      <div className="font-semibold text-[14px] mb-3">Quick Actions</div>
      <div className="flex gap-[10px] flex-wrap">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(`/integrations/${integration.id}/history`)}
          className="text-[12px] font-semibold gap-1.5"
        >
          <History size={12} />
          View History
        </Button>
        {integration.status === 'conflict' && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(`/integrations/${integration.id}/conflicts`)}
            className="text-[12px] font-semibold gap-1.5 bg-conflict-bg text-conflict border-conflict-border hover:bg-conflict-bg/80"
          >
            <AlertTriangle size={12} />
            Resolve Conflicts
          </Button>
        )}
        {integration.status === 'error' && (
          <Button
            variant="outline"
            size="sm"
            className="text-[12px] font-semibold gap-1.5"
          >
            <RefreshCw size={12} />
            Reconnect
          </Button>
        )}
      </div>
    </div>
  );
}
