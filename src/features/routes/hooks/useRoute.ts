import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { routeService } from '../services/route.service';

import type { Route } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

/** `data` is `null` when no route has this id (show a not-found state). */
export function useRoute(routeId: string): UseQueryResult<Route | null> {
  return useQuery({
    queryKey: queryKeys.routes.detail(routeId),
    queryFn: () => routeService.getRouteById(routeId),
  });
}
