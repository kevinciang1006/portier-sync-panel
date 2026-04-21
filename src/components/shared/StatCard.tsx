import type { ReactElement } from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subValue?: string;
}

export function StatCard({ icon: Icon, label, value, subValue }: StatCardProps): ReactElement {
  return (
    <div className="bg-surface border border-border rounded-lg p-5 shadow-sm flex-1">
      <div className="flex items-center gap-2 mb-3 text-text-muted">
        <Icon size={14} />
        <span className="text-[11px] font-semibold uppercase tracking-widest">{label}</span>
      </div>
      <div className="text-[28px] font-bold tracking-tight leading-none">{value}</div>
      {subValue && <div className="text-[12px] text-text-muted mt-1">{subValue}</div>}
    </div>
  );
}
