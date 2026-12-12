import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { routeService } from '../services/route.service';

import type { Route } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

/** Every route in the catalogue, e.g. to resolve the saved ones. */
export function useRoutes(): UseQueryResult<Route[]> {
  return useQuery({ queryKey: queryKeys.routes.list(), queryFn: routeService.getRoutes });
}
