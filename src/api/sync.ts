import type { SyncApprovalResponse } from '@/types';

const SYNC_API_URL = 'https://portier-takehometest.onrender.com/api/v1/data/sync';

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

export async function triggerSync(): Promise<SyncApprovalResponse> {
  const response = await fetch(SYNC_API_URL, { method: 'POST' });

  if (!response.ok) {
    if (response.status >= 400 && response.status < 500) {
      throw new SyncApiError(response.status, '4XX', 'Integration configuration error. Please check your credentials.');
    }
    if (response.status === 500) {
      throw new SyncApiError(500, '500', 'Internal server error. Please try again later.');
    }
    if (response.status === 502) {
      throw new SyncApiError(502, '502', 'Integration service is unreachable. The external client may be down.');
    }
    throw new SyncApiError(response.status, 'UNKNOWN', 'An unexpected error occurred.');
  }

  return response.json() as Promise<SyncApprovalResponse>;
}
