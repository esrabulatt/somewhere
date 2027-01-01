import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { weatherService } from './weather.service';

const FRESH_MS = 30 * 60_000;

export function useCityWeather(cityId: string) {
  return useQuery({
    queryKey: queryKeys.weather.byCity(cityId),
    queryFn: () => weatherService.getDays(cityId),
    enabled: weatherService.isAvailable,
    staleTime: FRESH_MS,
    retry: false,
  });
}
