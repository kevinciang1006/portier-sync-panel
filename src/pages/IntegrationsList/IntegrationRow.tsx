import { type ReactElement, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Integration } from '@/types';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { formatRelativeTime } from '@/lib/utils';
import { format } from 'date-fns';

interface IntegrationRowProps {
  integration: Integration;
  isLast: boolean;
}

export function IntegrationRow({ integration, isLast }: IntegrationRowProps): ReactElement {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/integrations/${integration.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid cursor-pointer transition-colors duration-[120ms] items-center"
      style={{
        gridTemplateColumns: '2fr 1fr 1fr 100px 120px',
        padding: '14px 20px',
        borderBottom: isLast ? 'none' : '1px solid #eeede9',
        background: hovered ? '#f4f3f0' : 'transparent',
      }}
    >
      <div className="flex items-center gap-3">
        <IntegrationLogo integration={integration} size={34} />
        <div>
          <div className="font-semibold text-[14px]">{integration.name}</div>
          <div className="text-[11px] text-text-muted mt-[1px]">{integration.category}</div>
        </div>
        {integration.conflictCount != null && (
          <span className="bg-conflict-bg text-conflict border border-conflict-border rounded-full px-[7px] py-[1px] text-[11px] font-semibold">
            {integration.conflictCount} conflicts
          </span>
        )}
      </div>

      <div><StatusBadge status={integration.status} /></div>

      <div className="text-[13px] text-text-secondary">
        <div>{formatRelativeTime(integration.lastSynced)}</div>
        <div className="text-[11px] text-text-muted mt-[1px]">
          {format(new Date(integration.lastSynced), 'MMM d, h:mm a')}
        </div>
      </div>

      <div className="text-[13px] font-semibold tabular-nums">
        {integration.totalRecords.toLocaleString()}
        {integration.status === 'syncing' && integration.syncProgress != null && (
          <div className="mt-[5px] h-[3px] bg-border rounded-full w-[60px] overflow-hidden">
            <div
              className="h-full rounded-full bg-syncing"
              style={{ width: `${integration.syncProgress}%` }}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className="font-mono text-[12px] text-text-secondary bg-bg px-[7px] py-[2px] rounded border border-border">
          {integration.version}
        </span>
        <span
          className="text-text-muted text-[16px] transition-opacity duration-[150ms]"
          style={{ opacity: hovered ? 1 : 0.3 }}
        >
          →
        </span>
      </div>
    </div>
  );
}
