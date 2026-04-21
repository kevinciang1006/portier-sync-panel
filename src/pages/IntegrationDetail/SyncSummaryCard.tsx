import type { ReactElement } from 'react';
import type { Integration } from '@/types';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { formatDate } from '@/lib/utils';

interface SyncSummaryCardProps {
  integration: Integration;
}

export function SyncSummaryCard({ integration }: SyncSummaryCardProps): ReactElement {
  const rows = [
    { label: 'Integration Name', value: integration.name },
    { label: 'Current Status', value: <StatusBadge status={integration.status} size="sm" /> },
    { label: 'Current Version', value: <span className="font-mono text-[12px]">{integration.version}</span> },
    { label: 'Last Sync', value: formatDate(integration.lastSynced) },
    { label: 'Records Tracked', value: integration.totalRecords.toLocaleString() },
    { label: 'Description', value: integration.description },
  ];

  return (
    <div className="bg-surface border border-border rounded-lg p-5 shadow-sm mb-5">
      <div className="font-semibold text-[14px] mb-4">Sync Summary</div>
      {rows.map((row, i) => (
        <div
          key={row.label}
          className="flex items-center justify-between py-[10px]"
          style={{ borderBottom: i < rows.length - 1 ? '1px solid #eeede9' : 'none' }}
        >
          <span className="text-[13px] text-text-muted">{row.label}</span>
          <span className="text-[13px] font-medium text-right">{row.value}</span>
        </div>
      ))}
    </div>
  );
}
