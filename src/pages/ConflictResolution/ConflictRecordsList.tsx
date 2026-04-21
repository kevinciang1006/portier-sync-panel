import type { ReactElement } from 'react';
import { FieldConflict } from './FieldConflict';
import type { ConflictRecord, FieldSelection } from '@/types';

const RECORD_TYPE_COLORS: Record<string, string> = {
  User: '#5b4fff',
  Profile: '#ea580c',
  Company: '#16a34a',
  Contact: '#2563eb',
};

interface ConflictRecordsListProps {
  records: ConflictRecord[];
  selections: Record<string, FieldSelection>;
  onSelect: (fieldId: string, side: FieldSelection) => void;
}

export function ConflictRecordsList({ records, selections, onSelect }: ConflictRecordsListProps): ReactElement {
  return (
    <div className="flex flex-col gap-4">
      {records.map((record) => {
        const color = RECORD_TYPE_COLORS[record.type] ?? '#5b4fff';
        return (
          <div key={record.id} className="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-border-subtle flex items-center gap-[10px] bg-surface-raised">
              <span
                className="w-7 h-7 rounded-md text-[11px] font-bold flex items-center justify-center"
                style={{ background: color + '18', color }}
              >
                {record.type[0]}
              </span>
              <span
                className="inline-block px-[7px] py-[1px] rounded text-[11px] font-semibold"
                style={{ background: color + '18', color }}
              >
                {record.type}
              </span>
              <span className="font-mono text-[12px] text-text-secondary font-medium">{record.id}</span>
              <span className="ml-auto text-[12px] text-text-muted">{record.conflictCount} field conflicts</span>
            </div>
            <div className="px-4 py-3 flex flex-col gap-4">
              {record.fields.map(field => (
                <FieldConflict
                  key={field.id}
                  field={field}
                  selected={selections[field.id] ?? field.selected}
                  onSelect={side => onSelect(field.id, side)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
