import type { ReactElement } from 'react';
import { Button } from '@/components/ui/button';
import { ChangeItem } from './ChangeItem';
import type { SyncChange } from '@/types';

interface ChangesReviewPanelProps {
  changes: SyncChange[];
  selectedChanges: Record<string, boolean>;
  selectedCount: number;
  approving: boolean;
  onToggle: (id: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onApprove: () => void;
  onCancel: () => void;
}

export function ChangesReviewPanel({
  changes,
  selectedChanges,
  selectedCount,
  approving,
  onToggle,
  onSelectAll,
  onDeselectAll,
  onApprove,
  onCancel,
}: ChangesReviewPanelProps): ReactElement {
  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onSelectAll} className="text-[12px]">Select All</Button>
          <Button variant="outline" size="sm" onClick={onDeselectAll} className="text-[12px]">Deselect All</Button>
        </div>
        <span className="text-[12px] text-text-muted font-medium">
          {selectedCount} of {changes.length} changes selected
        </span>
      </div>

      <div className="font-semibold text-[13px] mb-[10px]">Detailed Changes</div>

      <div className="flex flex-col gap-[10px] mb-6">
        {changes.map(change => (
          <ChangeItem
            key={change.id}
            change={change}
            selected={selectedChanges[change.id] ?? false}
            onToggle={onToggle}
          />
        ))}
      </div>

      <div className="flex justify-between items-center pt-5 border-t border-border mt-4">
        <Button variant="outline" onClick={onCancel} className="text-[13px]">
          ↺ Cancel Sync
        </Button>
        <Button
          size="lg"
          onClick={onApprove}
          disabled={selectedCount === 0 || approving}
          className="bg-text-primary text-white hover:bg-text-primary/90 text-[14px] font-semibold gap-2"
        >
          {approving ? (
            <>
              <span className="w-[13px] h-[13px] border-2 border-white border-t-transparent rounded-full animate-spin-fast" />
              Applying…
            </>
          ) : (
            `✓ Approve ${selectedCount} Change${selectedCount !== 1 ? 's' : ''}`
          )}
        </Button>
      </div>
    </>
  );
}
