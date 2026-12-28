import { useCities } from '@/features/cities';

import { GLOBE_REGIONS, summariseRegion } from '../engine';

import type { RegionSummary } from '../engine';

/** Each globe region's cities, routes and starting price (empty while loading). */
export function useRegionSummaries(): RegionSummary[] {
  const { data } = useCities();
  if (data === undefined) {
    return [];
  }
  return GLOBE_REGIONS.map(({ area }) => summariseRegion(data, area));
}
