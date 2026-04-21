import type { ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import type { FieldSelection } from '@/types';

interface ConflictToolbarProps {
  resolved: number;
  totalFields: number;
  integrationId: string;
  onSelectAll: (side: FieldSelection) => void;
}

export function ConflictToolbar({ resolved, totalFields, integrationId, onSelectAll }: ConflictToolbarProps): ReactElement {
  const navigate = useNavigate();

  return (
    <>
      <div className="my-4 flex items-center gap-3">
        <div className="flex-1 h-[6px] bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-synced rounded-full transition-all duration-300"
            style={{ width: `${(resolved / totalFields) * 100}%` }}
          />
        </div>
        <span className="text-[12px] text-text-muted whitespace-nowrap font-medium">
          {resolved} / {totalFields} resolved
        </span>
      </div>

      <div className="flex justify-between items-center mb-5 flex-wrap gap-[10px]">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onSelectAll('local')} className="text-[12px]">Accept All Local</Button>
          <Button variant="outline" size="sm" onClick={() => onSelectAll('external')} className="text-[12px]">Accept All External</Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(`/integrations/${integrationId}/history`)}
          className="text-[12px] text-text-muted"
        >
          ◷ View Version History
        </Button>
      </div>
    </>
  );
}
