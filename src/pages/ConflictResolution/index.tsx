import { type ReactElement, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IntegrationLogo } from '@/components/shared/IntegrationLogo';
import { ConflictRecordsList } from './ConflictRecordsList';
import { ConflictToolbar } from './ConflictToolbar';
import { useIntegrations } from '@/hooks/useIntegrations';
import { CONFLICTS } from '@/data/mock';
import type { FieldSelection } from '@/types';


export default function ConflictResolution(): ReactElement {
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

  function selectAll(side: FieldSelection): void {
    const next: Record<string, FieldSelection> = {};
    conflicts!.records.forEach(rec => {
      rec.fields.forEach(f => { next[f.id] = side; });
    });
    setSelections(next);
  }

  function handleSelect(fieldId: string, side: FieldSelection): void {
    setSelections(prev => ({ ...prev, [fieldId]: side }));
  }

  function handleMerge(): void {
    updateIntegrationStatus(id!, { status: 'synced', conflictCount: undefined });
    toast.success('Conflicts resolved. Integration is now synced.');
    navigate(`/integrations/${id}`);
  }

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

      <ConflictToolbar
        resolved={resolved}
        totalFields={totalFields}
        integrationId={id!}
        onSelectAll={selectAll}
      />

      <ConflictRecordsList
        records={conflicts.records}
        selections={selections}
        onSelect={handleSelect}
      />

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
