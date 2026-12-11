import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { routeService } from '../services/route.service';

import type { Route } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

export function useCityRoutes(cityId: string): UseQueryResult<Route[]> {
  return useQuery({
    queryKey: queryKeys.routes.byCity(cityId),
    queryFn: () => routeService.getRoutesByCity(cityId),
  });
}
