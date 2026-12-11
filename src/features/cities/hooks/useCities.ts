import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { cityService } from '../services/city.service';

import type { City } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

export function useCities(): UseQueryResult<City[]> {
  return useQuery({ queryKey: queryKeys.cities.list(), queryFn: cityService.getCities });
}
