import { DESTINATION_AREAS } from '@/data/schemas';

import type { DestinationArea } from '@/data/schemas';

/** Every area outside Türkiye. */
export const ABROAD_AREAS: readonly DestinationArea[] = DESTINATION_AREAS.filter(
  (area) => area !== 'domestic',
);

/** The first question of the budget step: where to look. */
export const TRIP_SCOPES = ['all', 'domestic', 'abroad'] as const;
export type TripScope = (typeof TRIP_SCOPES)[number];

/** Which scope a saved area list stands for. A list mixing home and abroad counts as all. */
export function scopeOf(areas: readonly DestinationArea[] | undefined): TripScope {
  if (areas === undefined || areas.length === 0 || areas.length === DESTINATION_AREAS.length) {
    return 'all';
  }
  if (areas.every((area) => area === 'domestic')) {
    return 'domestic';
  }
  return areas.includes('domestic') ? 'all' : 'abroad';
}

/** The area filter for a scope; `undefined` means no limit. */
export function areasForScope(scope: TripScope): DestinationArea[] | undefined {
  switch (scope) {
    case 'all':
      return undefined;
    case 'domestic':
      return ['domestic'];
    case 'abroad':
      return [...ABROAD_AREAS];
  }
}

/** Budget slider range (TRY, per person). The far right end means "no limit". */
export const BUDGET_SLIDER = { min: 5_000, max: 100_000, step: 2_500 } as const;
