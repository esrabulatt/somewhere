import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { vibeService } from '../services/vibe.service';

import type { Vibe } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

/** The selectable vibes, in display order. They rarely change, so they never go stale. */
export function useVibes(): UseQueryResult<Vibe[]> {
  return useQuery({
    queryKey: queryKeys.vibes.all,
    queryFn: vibeService.getVibes,
    staleTime: Infinity,
  });
}
