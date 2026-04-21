import type { ReactElement } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { format } from 'date-fns';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/StatusBadge';
import type { HistoryEntry, HistorySource } from '@/types';
import { cn } from '@/lib/utils';

interface HistoryRowProps {
  entry: HistoryEntry;
  isLatest: boolean;
  expanded: boolean;
  onToggle: () => void;
}

const SOURCE_STYLES: Record<HistorySource, { bg: string; color: string; border: string }> = {
  external: { bg: 'bg-syncing-bg',  color: 'text-syncing',  border: 'border-syncing-border' },
  system:   { bg: 'bg-synced-bg',   color: 'text-synced',   border: 'border-synced-border' },
  manual:   { bg: 'bg-accent-light', color: 'text-accent',  border: 'border-accent/20' },
  api:      { bg: 'bg-conflict-bg', color: 'text-conflict', border: 'border-conflict-border' },
};

export function HistoryRow({ entry, isLatest, expanded, onToggle }: HistoryRowProps): ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const srcCfg = SOURCE_STYLES[entry.source] ?? SOURCE_STYLES.system;

  const statusDotColor =
    entry.status === 'conflict' ? 'bg-conflict' :
    entry.status === 'error' ? 'bg-error' : 'bg-synced';

  return (
    <div className="relative pl-12 mb-1">
      <div
        className={cn('absolute left-[10px] top-[18px] w-[18px] h-[18px] rounded-full border-[3px] border-bg z-10 flex items-center justify-center', statusDotColor)}
      />

      <div className="bg-surface border border-border rounded-lg mb-2 shadow-sm overflow-hidden">
        <div
          onClick={onToggle}
          className="px-4 py-[14px] flex items-center gap-3 flex-wrap cursor-pointer"
        >
          <ChevronRight
            size={10}
            className={cn('text-text-muted transition-transform duration-200 flex-shrink-0', expanded && 'rotate-90')}
          />
          <div className="font-mono text-[12px] text-text-secondary min-w-[140px]">
            {format(new Date(entry.timestamp), 'MMM d, h:mm a')}
            {isLatest && (
              <span className="ml-[6px] bg-text-primary text-white text-[9px] font-sans px-[5px] py-[1px] rounded align-middle">
                LATEST
              </span>
            )}
          </div>
          <span className={cn(
            'px-[9px] py-[2px] rounded-full text-[11px] font-semibold border capitalize',
            srcCfg.bg, srcCfg.color, srcCfg.border,
          )}>
            {entry.source}
          </span>
          <span className="font-mono text-[12px] text-text-muted bg-bg px-[7px] py-[2px] rounded border border-border">
            {entry.version}
          </span>
          <span className="flex-1 text-[13px] font-medium">{entry.summary}</span>
          <StatusBadge status={entry.status} size="sm" />
          <Button
            variant="ghost"
            size="sm"
            onClick={e => { e.stopPropagation(); navigate(`/integrations/${id}/history/${entry.id}/diff`); }}
            className="text-[12px] text-text-muted hover:text-text-primary"
          >
            View Changes
          </Button>
        </div>

        {expanded && (
          <div className="px-4 pb-[14px] pt-0 border-t border-border-subtle">
            <div className="pt-3 flex gap-6 flex-wrap">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1">Details</div>
                <div className="text-[13px] text-text-secondary">{entry.details}</div>
              </div>
              {entry.recordsAffected > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1">Records Affected</div>
                  <div className="text-[22px] font-bold tracking-tight">{entry.recordsAffected}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
