import { useMutation } from '@tanstack/react-query';
import { triggerSync } from '@/api/sync';

export function useSync() {
  return useMutation({
    mutationFn: triggerSync,
  });
}
