import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { triggerSync } from '@/api/sync';
import type { SyncApprovalResponse } from '@/types';

export function useSync(): UseMutationResult<SyncApprovalResponse, Error, string> {
  return useMutation({
    mutationFn: triggerSync,
  });
}
