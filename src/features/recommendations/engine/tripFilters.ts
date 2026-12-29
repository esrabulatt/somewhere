import { ENGINE_CONFIG } from './config';

import type { City, TravelPreferences, TripFilters } from '@/data/schemas';

/** Days of the trip: the planned length, else the city's shortest recommended stay. */
export function tripDays(city: City, preferences: TravelPreferences): number {
  return preferences.durationDays ?? city.recommendedDays?.min ?? ENGINE_CONFIG.defaultTripDays;
}

/** Whether the city is in one of the chosen areas (or none were chosen). */
export function isInAreas(city: City, { areas }: TripFilters): boolean {
  return areas === undefined || areas.length === 0 || areas.includes(city.destinationArea);
}
