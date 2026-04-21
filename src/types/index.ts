export type IntegrationStatus = 'synced' | 'syncing' | 'conflict' | 'error';
export type ChangeType = 'UPDATE' | 'ADD' | 'DELETE';
export type HistorySource = 'system' | 'manual' | 'external' | 'api';
export type FieldSelection = 'local' | 'external';

export interface Integration {
  id: string;
  name: string;
  status: IntegrationStatus;
  lastSynced: string;
  version: string;
  totalRecords: number;
  lastSyncDuration: string;
  logoColor: string;
  logoInitials: string;
  category: string;
  description: string;
  conflictCount?: number;
  errorMessage?: string;
  errorCode?: string;
  syncProgress?: number;
}

export interface SyncChange {
  id: string;
  field_name: string;
  change_type: ChangeType;
  current_value: string | null;
  new_value: string | null;
}

export interface SyncApprovalResponse {
  code: string;
  message: string;
  data: {
    sync_approval: {
      application_name: string;
      changes: SyncChange[];
    };
    metadata: Record<string, unknown>;
  };
}

export interface ConflictField {
  id: string;
  fieldName: string;
  localValue: string;
  externalValue: string;
  selected: FieldSelection;
  isUrl?: boolean;
  isCode?: boolean;
}

export interface ConflictRecord {
  id: string;
  type: string;
  conflictCount: number;
  fields: ConflictField[];
}

export interface ConflictData {
  integrationId: string;
  totalConflicts: number;
  records: ConflictRecord[];
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  source: HistorySource;
  version: string;
  summary: string;
  details: string;
  recordsAffected: number;
  status: IntegrationStatus;
}

export interface VersionDiffEntry {
  id: string;
  entityType: string;
  fieldName: string;
  changeType: ChangeType;
  previousValue: string | null;
  newValue: string | null;
}

export interface VersionDiff {
  fromVersion: string;
  toVersion: string;
  added: number;
  updated: number;
  deleted: number;
  totalChanges: number;
  changes: VersionDiffEntry[];
}
