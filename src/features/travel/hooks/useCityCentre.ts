import { useQuery } from '@tanstack/react-query';

import { repository } from '@/data';
import { queryKeys } from '@/lib';

import type { TravelPlace } from '../engine';

/** The centre of a city as a place to set off from, or `undefined` until it loads. */
export function useCityCentre(cityId: string): TravelPlace | undefined {
  const { data: city } = useQuery({
    queryKey: queryKeys.cities.detail(cityId),
    queryFn: () => repository.getCityById(cityId),
  });
  return city ? { coordinates: city.coordinates } : undefined;
}
