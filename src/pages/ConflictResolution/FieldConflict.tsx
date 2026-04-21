import { type ReactElement, useState } from 'react';
import type { ConflictField, FieldSelection } from '@/types';

const CODE_FONT_SIZE = 11;
const PROSE_FONT_SIZE = 13;

interface FieldConflictProps {
  field: ConflictField;
  selected: FieldSelection;
  onSelect: (side: FieldSelection) => void;
}

export function FieldConflict({ field, selected, onSelect }: FieldConflictProps): ReactElement {
  return (
    <div>
      <div className="text-[12px] font-semibold mb-2 text-text-secondary tracking-wide">
        {field.fieldName}
      </div>
      <div className="grid gap-[10px]" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <FieldOption
          side="local"
          label="Current (Local)"
          value={field.localValue}
          isCode={field.isCode}
          isUrl={field.isUrl}
          selected={selected === 'local'}
          onSelect={() => onSelect('local')}
        />
        <FieldOption
          side="external"
          label="New (External)"
          value={field.externalValue}
          isCode={field.isCode}
          isUrl={field.isUrl}
          selected={selected === 'external'}
          onSelect={() => onSelect('external')}
        />
      </div>
    </div>
  );
}

interface FieldOptionProps {
  side: FieldSelection;
  label: string;
  value: string;
  isCode?: boolean;
  isUrl?: boolean;
  selected: boolean;
  onSelect: () => void;
}

function FieldOption({ side, label, value, isCode, isUrl, selected, onSelect }: FieldOptionProps): ReactElement {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-md overflow-hidden cursor-pointer transition-all duration-150"
      style={{
        border: `2px solid ${selected ? '#5b4fff' : hovered ? '#e4e2dc' : '#eeede9'}`,
        boxShadow: selected ? '0 0 0 3px #ede9ff' : 'none',
      }}
    >
      <div
        className="px-3 py-[7px] flex items-center justify-between border-b"
        style={{
          background: selected ? '#ede9ff' : '#f4f3f0',
          borderBottomColor: selected ? '#5b4fff30' : '#eeede9',
        }}
      >
        <span
          className="text-[11px] font-semibold uppercase tracking-widest"
          style={{ color: selected ? '#5b4fff' : '#9b9990' }}
        >
          {label}
        </span>
        {selected ? (
          <span className="bg-accent text-white text-[10px] px-2 py-[2px] rounded-full font-bold">
            ✓ Selected
          </span>
        ) : (
          <span
            className="text-[11px] text-text-muted transition-opacity duration-150"
            style={{ opacity: hovered ? 1 : 0.4 }}
          >
            Use This
          </span>
        )}
      </div>
      <div
        className="px-3 py-[10px] min-h-[40px]"
        style={{
          background: selected ? '#faf9ff' : '#ffffff',
          fontFamily: isCode ? "'DM Mono', monospace" : 'inherit',
          fontSize: isCode ? CODE_FONT_SIZE : PROSE_FONT_SIZE,
          wordBreak: 'break-all',
        }}
      >
        {isUrl ? (
          <div className="flex flex-col gap-1">
            <div className="w-full h-12 bg-bg rounded border border-border flex items-center justify-center text-text-muted text-[11px]">
              {side === 'local' ? '📷 Local image' : '🌐 External image'}
            </div>
            <span className="text-[10px] text-text-muted break-all">{value}</span>
          </div>
        ) : (
          value
        )}
      </div>
    </div>
  );
}
