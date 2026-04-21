import { type ReactElement, useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useIntegrations } from '@/hooks/useIntegrations';
import { IntegrationRow } from './IntegrationRow';
import type { IntegrationStatus } from '@/types';

type FilterTab = 'all' | IntegrationStatus;

export default function IntegrationsList(): ReactElement {
  const { integrations } = useIntegrations();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterTab>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const filtered = integrations.filter(i => {
    const matchSearch =
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase()) ||
      i.description.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || i.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const counts = {
    all: integrations.length,
    synced: integrations.filter(i => i.status === 'synced').length,
    syncing: integrations.filter(i => i.status === 'syncing').length,
    conflict: integrations.filter(i => i.status === 'conflict').length,
    error: integrations.filter(i => i.status === 'error').length,
  };

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'synced', label: 'Synced' },
    { key: 'syncing', label: 'Syncing' },
    { key: 'conflict', label: 'Conflict' },
    { key: 'error', label: 'Error' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-[22px] font-bold tracking-tight">Integrations</h1>
        <p className="text-text-muted text-[13px] mt-1">Manage and monitor your connected integrations</p>
      </div>

      <div className="flex gap-[10px] mb-6 flex-wrap">
        {[
          { label: 'Total', value: integrations.length, color: '#1a1916' },
          { label: 'Synced', value: counts.synced, color: '#16a34a' },
          { label: 'Conflicts', value: counts.conflict, color: '#d97706' },
          { label: 'Errors', value: counts.error, color: '#dc2626' },
        ].map(s => (
          <div
            key={s.label}
            className="bg-surface border border-border rounded-md px-4 py-[10px] flex items-center gap-[10px] shadow-sm"
          >
            <span className="text-[20px] font-bold tracking-tight" style={{ color: s.color }}>{s.value}</span>
            <span className="text-[12px] text-text-muted font-medium">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-5 items-center flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-[14px] pointer-events-none">⌕</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search integrations…"
            className="w-full pl-[34px] pr-3 py-[9px] border border-border rounded-md bg-surface text-[13px] text-text-primary outline-none shadow-sm font-sans focus:border-accent transition-colors"
          />
        </div>
        <div className="flex gap-[2px] bg-surface border border-border rounded-md p-[3px] shadow-sm">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setStatusFilter(t.key)}
              className="px-3 py-[5px] rounded-[5px] border-none cursor-pointer font-sans text-[12px] font-semibold transition-all duration-150"
              style={{
                background: statusFilter === t.key ? '#1a1916' : 'transparent',
                color: statusFilter === t.key ? '#fff' : '#9b9990',
              }}
            >
              {t.label}
              {counts[t.key] > 0 && (
                <span className="ml-[5px] opacity-70">{counts[t.key]}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
        <div
          className="grid py-[11px] px-5 border-b border-border bg-surface-raised"
          style={{ gridTemplateColumns: '2fr 1fr 1fr 100px 120px' }}
        >
          {['Integration', 'Status', 'Last Synced', 'Records', 'Version'].map(h => (
            <div key={h} className="text-[11px] font-semibold tracking-widest uppercase text-text-muted">{h}</div>
          ))}
        </div>

        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="grid py-4 px-5 border-b border-border-subtle items-center"
              style={{ gridTemplateColumns: '2fr 1fr 1fr 100px 120px' }}
            >
              <div className="flex items-center gap-3">
                <Skeleton className="w-[34px] h-[34px] rounded-[10px]" />
                <div className="space-y-1">
                  <Skeleton className="h-[14px] w-[100px]" />
                  <Skeleton className="h-[11px] w-[60px]" />
                </div>
              </div>
              <Skeleton className="h-[22px] w-[70px] rounded-full" />
              <Skeleton className="h-[13px] w-[80px]" />
              <Skeleton className="h-[13px] w-[50px]" />
              <Skeleton className="h-[22px] w-[60px] rounded" />
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-text-muted text-[13px]">
            No integrations match your search.
          </div>
        ) : (
          filtered.map((integration, idx) => (
            <IntegrationRow
              key={integration.id}
              integration={integration}
              isLast={idx === filtered.length - 1}
            />
          ))
        )}
      </div>
    </div>
  );
}
