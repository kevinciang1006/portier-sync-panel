import type { ReactElement } from 'react';
import type { IntegrationStatus } from '@/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: IntegrationStatus;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<IntegrationStatus, { label: string; dot: string; bg: string; border: string; text: string }> = {
  synced:   { label: 'Synced',   dot: 'bg-synced',   bg: 'bg-synced-bg',   border: 'border-synced-border',   text: 'text-synced' },
  syncing:  { label: 'Syncing',  dot: 'bg-syncing',  bg: 'bg-syncing-bg',  border: 'border-syncing-border',  text: 'text-syncing' },
  conflict: { label: 'Conflict', dot: 'bg-conflict', bg: 'bg-conflict-bg', border: 'border-conflict-border', text: 'text-conflict' },
  error:    { label: 'Error',    dot: 'bg-error',    bg: 'bg-error-bg',    border: 'border-error-border',    text: 'text-error' },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps): ReactElement {
  const cfg = STATUS_CONFIG[status];
  const isSyncing = status === 'syncing';

  return (
    <span className={cn(
      'inline-flex items-center gap-[5px] rounded-full border font-semibold whitespace-nowrap',
      cfg.bg, cfg.border, cfg.text,
      size === 'sm' ? 'px-2 py-[3px] text-[11px]' : 'px-[10px] py-1 text-[12px]',
    )}>
      <span className={cn(
        'w-[6px] h-[6px] rounded-full flex-shrink-0',
        cfg.dot,
        isSyncing && 'animate-sync-dot',
      )} />
      {cfg.label}
    </span>
  );
}
