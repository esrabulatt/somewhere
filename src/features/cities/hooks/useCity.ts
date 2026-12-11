import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { cityService } from '../services/city.service';

import type { City } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

/** `data` is `null` when no city has this id (show a not-found state). */
export function useCity(cityId: string): UseQueryResult<City | null> {
  return useQuery({
    queryKey: queryKeys.cities.detail(cityId),
    queryFn: () => cityService.getCityById(cityId),
  });
}
