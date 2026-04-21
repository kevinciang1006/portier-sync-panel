import type { ReactElement } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { Integration, IntegrationStatus } from '@/types';

interface SidebarProps {
  integrations: Integration[];
}

export function Sidebar({ integrations }: SidebarProps): ReactElement {
  const navigate = useNavigate();
  const location = useLocation();

  const conflicts = integrations.filter(i => i.status === 'conflict').length;
  const errors = integrations.filter(i => i.status === 'error').length;
  const isListActive = location.pathname === '/';

  return (
    <aside className="w-[220px] bg-sidebar text-sidebar-text flex flex-col flex-shrink-0 sticky top-0 h-screen overflow-y-auto">
      <div className="px-[18px] py-[22px] pb-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-[9px]">
          <div className="w-7 h-7 rounded-[7px] bg-accent flex items-center justify-center text-[13px] font-extrabold text-white">
            P
          </div>
          <div>
            <div className="text-[13px] font-bold tracking-tight">Portier</div>
            <div className="text-[10px] text-sidebar-muted tracking-[0.06em]">SYNC PANEL</div>
          </div>
        </div>
      </div>

      <nav className="px-[10px] py-3 flex-1">
        <div className="text-[10px] font-bold tracking-[0.1em] text-sidebar-muted px-2 mb-1">OVERVIEW</div>
        <SidebarItem
          label="All Integrations"
          icon="⊞"
          active={isListActive}
          onClick={() => navigate('/')}
          badge={conflicts + errors > 0 ? conflicts + errors : undefined}
          badgeColor="#d97706"
        />

        <div className="text-[10px] font-bold tracking-[0.1em] text-sidebar-muted px-2 pt-4 pb-1">INTEGRATIONS</div>
        {integrations.map(i => (
          <SidebarItem
            key={i.id}
            label={i.name}
            icon={i.logoInitials}
            iconColor={i.logoColor}
            active={location.pathname.startsWith(`/integrations/${i.id}`) }
            onClick={() => navigate(`/integrations/${i.id}`)}
            status={i.status}
            badge={i.conflictCount ?? (i.status === 'error' ? '!' : undefined)}
            badgeColor={i.status === 'error' ? '#dc2626' : '#d97706'}
          />
        ))}
      </nav>

      <div className="px-[10px] py-3 border-t border-white/[0.06]">
        <div className="text-[11px] text-sidebar-muted px-2">
          {integrations.length} integrations connected
        </div>
      </div>
    </aside>
  );
}

interface SidebarItemProps {
  label: string;
  icon: string;
  iconColor?: string;
  active: boolean;
  onClick: () => void;
  status?: IntegrationStatus;
  badge?: number | string;
  badgeColor?: string;
}

function SidebarItem({ label, icon, iconColor, active, onClick, status, badge, badgeColor }: SidebarItemProps): ReactElement {
  const showDot = status && status !== 'synced';
  const dotColor = status === 'syncing' ? '#2563eb' : status === 'conflict' ? '#d97706' : '#dc2626';

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-[9px] px-2 py-[7px] rounded-[7px] border-none cursor-pointer',
        'text-[13px] text-left mb-[1px] transition-all duration-[120ms] font-inherit',
        active
          ? 'bg-sidebar-active text-white font-semibold'
          : 'bg-transparent text-sidebar-text font-normal hover:bg-sidebar-hover',
      )}
    >
      <span
        className="w-[22px] h-[22px] rounded-[5px] text-[9px] font-bold flex items-center justify-center flex-shrink-0 tracking-tight"
        style={{
          background: iconColor ? iconColor + '28' : '#ffffff18',
          color: iconColor || '#7a7875',
        }}
      >
        {icon}
      </span>
      <span className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap">{label}</span>
      {showDot && (
        <span
          className={cn('w-[6px] h-[6px] rounded-full flex-shrink-0', status === 'syncing' && 'animate-sync-dot')}
          style={{ background: dotColor }}
        />
      )}
      {badge != null && (
        <span
          className="text-white text-[9px] px-[5px] py-[1px] rounded-full font-bold flex-shrink-0"
          style={{ background: badgeColor }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}
