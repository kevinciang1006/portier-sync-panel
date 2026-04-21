import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { FieldConflict } from './FieldConflict';
import { useIntegrations } from '@/hooks/useIntegrations';
import { CONFLICTS } from '@/data/mock';
import type { ConflictRecord, FieldSelection } from '@/types';

export default function ConflictResolution() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { integrations, updateIntegrationStatus } = useIntegrations();

  const integration = integrations.find(i => i.id === id);
  const conflicts = id ? CONFLICTS[id] : null;

  const [selections, setSelections] = useState<Record<string, FieldSelection>>(() => {
    const init: Record<string, FieldSelection> = {};
    conflicts?.records.forEach(rec => {
      rec.fields.forEach(f => { init[f.id] = f.selected; });
    });
    return init;
  });

  if (!integration || !conflicts) {
    return (
      <div className="text-center py-20 text-text-muted">
        No conflict data found.{' '}
        <button className="text-accent underline" onClick={() => navigate(`/integrations/${id}`)}>
          Go back
        </button>
      </div>
    );
  }

  const totalFields = conflicts.records.reduce((s, r) => s + r.fields.length, 0);
  const resolved = Object.keys(selections).length;

  function selectAll(side: FieldSelection) {
    const next: Record<string, FieldSelection> = {};
    conflicts!.records.forEach(rec => {
      rec.fields.forEach(f => { next[f.id] = side; });
    });
    setSelections(next);
  }

  function handleSelect(fieldId: string, side: FieldSelection) {
    setSelections(prev => ({ ...prev, [fieldId]: side }));
  }

  function handleMerge() {
    updateIntegrationStatus(id!, { status: 'synced', conflictCount: undefined });
    toast.success('Conflicts resolved. Integration is now synced.');
    navigate(`/integrations/${id}`);
  }

  const RECORD_COLORS: Record<string, string> = {
    User: '#5b4fff',
    Profile: '#ea580c',
    Company: '#16a34a',
    Contact: '#2563eb',
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-conflict-bg border border-conflict-border rounded-md p-[14px] mb-5 flex items-start gap-3">
        <span className="text-conflict text-[15px] mt-[1px]">⚠</span>
        <div>
          <div className="font-semibold text-conflict text-[13px]">Conflict Resolution Required</div>
          <div className="text-text-secondary text-[13px] mt-0.5">
            Field-level conflicts detected between local and external data. Review each field and choose which version to keep.
          </div>
        </div>
      </div>

      <button
        onClick={() => navigate(`/integrations/${id}`)}
        className="inline-flex items-center gap-1.5 text-text-muted text-[13px] font-medium mb-5 bg-none border-none cursor-pointer hover:text-text-primary transition-colors"
      >
        <ArrowLeft size={14} />
        Back to integration
      </button>

      <div className="flex items-start gap-3 mb-2">
        <IntegrationLogo integration={integration} size={36} />
        <div>
          <h1 className="text-[20px] font-bold tracking-tight">{integration.name} — Resolve Conflicts</h1>
          <p className="text-text-muted text-[13px] mt-[3px]">
            {conflicts.totalConflicts} field conflicts across {conflicts.records.length} records
          </p>
        </div>
      </div>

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
          <Button variant="outline" size="sm" onClick={() => selectAll('local')} className="text-[12px]">Accept All Local</Button>
          <Button variant="outline" size="sm" onClick={() => selectAll('external')} className="text-[12px]">Accept All External</Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(`/integrations/${id}/history`)}
          className="text-[12px] text-text-muted"
        >
          ◷ View Version History
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {conflicts.records.map((record: ConflictRecord) => {
          const color = RECORD_COLORS[record.type] ?? '#5b4fff';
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
                    onSelect={side => handleSelect(field.id, side)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-7 pt-5 border-t border-border">
        <Button variant="outline" onClick={() => navigate(`/integrations/${id}`)} className="text-[13px]">
          Cancel
        </Button>
        <Button
          size="lg"
          onClick={handleMerge}
          className="bg-text-primary text-white hover:bg-text-primary/90 text-[14px] font-semibold"
        >
          ✓ Merge Changes ({resolved}/{totalFields})
        </Button>
      </div>
    </div>
  );
}
