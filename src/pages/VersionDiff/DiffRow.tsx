import type { ReactElement } from 'react';
import type { VersionDiffEntry, ChangeType } from '@/types';

interface DiffRowProps {
  entry: VersionDiffEntry;
}

const CHANGE_TYPE_STYLE: Record<ChangeType, { bg: string; color: string; label: string; prevBg: string; newBg: string }> = {
  UPDATE: { bg: 'bg-syncing-bg', color: 'text-syncing', label: 'UPDATE', prevBg: 'bg-bg', newBg: 'bg-syncing-bg' },
  ADD:    { bg: 'bg-synced-bg',  color: 'text-synced',  label: 'ADD',    prevBg: 'bg-bg', newBg: 'bg-synced-bg' },
  DELETE: { bg: 'bg-error-bg',   color: 'text-error',   label: 'DELETE', prevBg: 'bg-error-bg', newBg: 'bg-bg' },
};

export function DiffRow({ entry }: DiffRowProps): ReactElement {
  const typeCfg = CHANGE_TYPE_STYLE[entry.changeType] ?? CHANGE_TYPE_STYLE.UPDATE;

  return (
    <div className="bg-surface border border-border rounded-lg p-4 shadow-sm">
      <div className="flex items-center gap-[10px] mb-3">
        <span className="font-semibold text-[13px]">{entry.fieldName}</span>
        <span className="font-mono text-[11px] text-text-muted">({entry.id})</span>
        <span className={`inline-block px-[7px] py-[1px] rounded text-[11px] font-semibold ${typeCfg.bg} ${typeCfg.color}`}>
          {typeCfg.label}
        </span>
        <span className="ml-auto text-[11px] text-text-muted bg-bg px-[7px] py-[2px] rounded border border-border">
          {entry.entityType}
        </span>
      </div>
      <div className="grid gap-[10px]" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div>
          <div className="text-[11px] font-semibold text-text-muted uppercase tracking-widest mb-[6px]">Previous Value</div>
          <div
            className={`px-3 py-[10px] rounded-md border min-h-[40px] flex items-center font-mono text-[12px]
              ${entry.changeType === 'DELETE' ? 'bg-error-bg border-error-border text-error line-through' : 'bg-bg border-border text-text-secondary'}`}
          >
            {entry.previousValue ?? <span className="text-text-muted italic">—</span>}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold text-text-muted uppercase tracking-widest mb-[6px]">New Value</div>
          <div
            className={`px-3 py-[10px] rounded-md border min-h-[40px] flex items-center font-mono text-[12px]
              ${entry.changeType === 'ADD'
                ? 'bg-synced-bg border-synced-border text-synced'
                : entry.changeType === 'UPDATE'
                ? 'bg-syncing-bg border-syncing-border text-syncing'
                : 'bg-bg border-border text-text-muted'
              }`}
          >
            {entry.newValue ?? <span className="italic">—</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
