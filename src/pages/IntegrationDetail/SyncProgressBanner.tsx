import type { ReactElement } from 'react';
interface SyncProgressBannerProps {
  progress: number | undefined;
  isPendingFetch: boolean;
}

export function SyncProgressBanner({ progress, isPendingFetch }: SyncProgressBannerProps): ReactElement {
  return (
    <div className="bg-surface border border-border rounded-lg mb-5 overflow-hidden shadow-sm">
      <div className="px-5 py-[14px] flex items-center gap-3">
        <span className="w-[14px] h-[14px] border-2 border-syncing border-t-transparent rounded-full animate-spin-fast flex-shrink-0" />
        <span className="text-[13px] font-medium text-syncing">
          {isPendingFetch
            ? 'Fetching sync data from server…'
            : `Syncing in progress — ${progress ?? 0}% complete`}
        </span>
      </div>
      <div className="h-[3px] bg-border">
        <div
          className="h-full bg-syncing transition-all duration-500"
          style={{ width: isPendingFetch ? '40%' : `${progress ?? 0}%` }}
        />
      </div>
    </div>
  );
}
