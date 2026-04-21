import type { SyncApprovalResponse } from '@/types';

const SYNC_API_BASE = import.meta.env.VITE_SYNC_API_BASE as string;

export class SyncApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'SyncApiError';
    this.status = status;
    this.code = code;
  }
}

export async function triggerSync(applicationId: string): Promise<SyncApprovalResponse> {
  const url = `${SYNC_API_BASE}?application_id=${encodeURIComponent(applicationId)}`;
  const response = await fetch(url, { method: 'GET' });

  if (!response.ok) {
    if (response.status === 502) {
      throw new SyncApiError(502, '502', 'Integration service is unreachable. The external client may be down.');
    }
    if (response.status === 500) {
      throw new SyncApiError(500, '500', 'Internal server error. Please try again later.');
    }
    if (response.status >= 400 && response.status < 500) {
      throw new SyncApiError(response.status, '4XX', 'Integration configuration error. Please check your credentials.');
    }
    throw new SyncApiError(response.status, 'UNKNOWN', 'An unexpected error occurred.');
  }

  // response.json() returns Promise<unknown>; we trust the API contract matches our type
  return response.json() as Promise<SyncApprovalResponse>;
}
