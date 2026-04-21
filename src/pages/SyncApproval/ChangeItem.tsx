import type { ReactElement } from 'react';
import type { SyncChange, ChangeType } from '@/types';

interface ChangeItemProps {
  change: SyncChange;
  selected: boolean;
  onToggle: (id: string) => void;
}

const CHANGE_TYPE_STYLE: Record<ChangeType, { bg: string; color: string; border: string; label: string }> = {
  UPDATE: { bg: 'bg-syncing-bg', color: 'text-syncing', border: 'border-syncing-border', label: 'UPDATE' },
  ADD:    { bg: 'bg-synced-bg',  color: 'text-synced',  border: 'border-synced-border',  label: 'ADD' },
  DELETE: { bg: 'bg-error-bg',   color: 'text-error',   border: 'border-error-border',   label: 'DELETE' },
};

export function ChangeItem({ change, selected, onToggle }: ChangeItemProps): ReactElement {
  const typeCfg = CHANGE_TYPE_STYLE[change.change_type] ?? CHANGE_TYPE_STYLE.UPDATE;

  return (
    <div
      onClick={() => onToggle(change.id)}
      className="rounded-md overflow-hidden cursor-pointer transition-all duration-150"
      style={{
        border: `1.5px solid ${selected ? '#5b4fff' : '#e4e2dc'}`,
        boxShadow: selected ? '0 0 0 3px #ede9ff' : 'none',
      }}
    >
      <div
        className="px-[14px] py-[10px] flex items-center gap-[10px] border-b border-border-subtle"
        style={{ background: selected ? '#faf9ff' : '#fdfcfa' }}
      >
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(change.id)}
          onClick={e => e.stopPropagation()}
          className="w-[14px] h-[14px] cursor-pointer accent-accent"
        />
        <span className="font-semibold text-[13px]">{change.field_name}</span>
        <span className="font-mono text-[11px] text-text-muted">({change.id})</span>
        <span className={`inline-block px-[7px] py-[1px] rounded text-[11px] font-semibold ${typeCfg.bg} ${typeCfg.color}`}>
          {typeCfg.label}
        </span>
      </div>
      <div className="px-[14px] py-[10px] grid gap-[10px]" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div>
          <div className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mb-[5px]">Current Value</div>
          <div className="font-mono text-[12px] px-[10px] py-[7px] bg-bg rounded-md border border-border">
            {change.current_value ?? <span className="text-text-muted italic">null</span>}
          </div>
        </div>
        <div>
          <div className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mb-[5px]">New Value</div>
          <div className={`font-mono text-[12px] px-[10px] py-[7px] rounded-md border ${typeCfg.bg} ${typeCfg.border} ${typeCfg.color}`}>
            {change.new_value ?? <span className="italic">null</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
