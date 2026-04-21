import { describe, it, expect, vi, beforeEach } from 'vitest';
import { triggerSync, SyncApiError } from './sync';

const mockResponse = (status: number, body: unknown) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('triggerSync', () => {
  it('returns parsed response on success', async () => {
    const payload = { changes: [], metadata: { total: 0 } };
    vi.spyOn(globalThis, 'fetch').mockReturnValue(mockResponse(200, payload) as ReturnType<typeof fetch>);

    const result = await triggerSync('app-123');

    expect(result).toEqual(payload);
  });

  it('throws SyncApiError with status 502 on gateway error', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(mockResponse(502, {}) as ReturnType<typeof fetch>);

    await expect(triggerSync('app-123')).rejects.toThrow(SyncApiError);
    await expect(triggerSync('app-123')).rejects.toMatchObject({ status: 502 });
  });

  it('throws SyncApiError with status 500 on server error', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(mockResponse(500, {}) as ReturnType<typeof fetch>);

    await expect(triggerSync('app-123')).rejects.toMatchObject({ status: 500 });
  });

  it('throws SyncApiError on 4xx config error', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(mockResponse(401, {}) as ReturnType<typeof fetch>);

    await expect(triggerSync('app-123')).rejects.toMatchObject({ code: '4XX' });
  });

  it('encodes application_id in the query string', async () => {
    const payload = { changes: [] };
    const spy = vi.spyOn(globalThis, 'fetch').mockReturnValue(mockResponse(200, payload) as ReturnType<typeof fetch>);

    await triggerSync('app id with spaces');

    expect(spy).toHaveBeenCalledWith(
      expect.stringContaining('application_id=app%20id%20with%20spaces'),
      expect.any(Object),
    );
  });
});
