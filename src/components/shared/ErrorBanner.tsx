import type { ReactElement } from 'react';
interface ErrorBannerProps {
  status: number;
  message: string;
}

export function ErrorBanner({ status, message }: ErrorBannerProps): ReactElement {
  const is4xx = status >= 400 && status < 500;
  const is500 = status === 500;
  const is502 = status === 502;

  let title = 'Sync Error';
  if (is4xx) title = `Configuration Error (${status})`;
  else if (is502) title = 'Service Unreachable (502)';
  else if (is500) title = 'Internal Server Error (500)';

  return (
    <div className="bg-error-bg border border-error-border rounded-md p-4 mb-5 flex items-start gap-3">
      <span className="text-error font-bold text-sm mt-0.5">✕</span>
      <div>
        <div className="font-semibold text-error text-[13px]">{title}</div>
        <div className="text-text-secondary text-[13px] mt-0.5">{message}</div>
      </div>
    </div>
  );
}
