import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import type { ReactNode } from 'react';
import { useSyncNow } from './useSyncNow';
import { triggerSync, SyncApiError } from '@/api/sync';
import { toast } from 'sonner';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router-dom')>();
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('@/api/sync', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/api/sync')>();
  return { ...actual, triggerSync: vi.fn() };
});

vi.mock('sonner', () => ({ toast: { error: vi.fn() } }));

function makeWrapper() {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  };
}

const fakeResponse = {
  code: 'OK',
  message: '',
  data: {
    sync_approval: { application_name: 'Test App', changes: [] },
    metadata: {},
  },
};

describe('useSyncNow', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('navigates to sync approval page with API data on success', async () => {
    vi.mocked(triggerSync).mockResolvedValue(fakeResponse);

    const { result } = renderHook(() => useSyncNow('app-123'), { wrapper: makeWrapper() });
    result.current.trigger();

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/integrations/app-123/sync', {
        state: { apiData: fakeResponse },
      });
    });
  });

  it('shows toast with status code and message when SyncApiError is thrown', async () => {
    vi.mocked(triggerSync).mockRejectedValue(
      new SyncApiError(502, '502', 'Integration service is unreachable. The external client may be down.'),
    );

    const { result } = renderHook(() => useSyncNow('app-123'), { wrapper: makeWrapper() });
    result.current.trigger();

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'Sync failed (502): Integration service is unreachable. The external client may be down.',
      );
    });
  });

  it('shows fallback toast when error is not a SyncApiError', async () => {
    vi.mocked(triggerSync).mockRejectedValue(new Error('fetch failed'));

    const { result } = renderHook(() => useSyncNow('app-123'), { wrapper: makeWrapper() });
    result.current.trigger();

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Could not reach sync service. Please try again.');
    });
  });
});
