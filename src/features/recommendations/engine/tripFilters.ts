import { ENGINE_CONFIG } from './config';

import type { City, TravelPreferences, TripFilters } from '@/data/schemas';

/** Days used to price a trip: the planned length, else the city's shortest recommended stay. */
export function tripDays(city: City, preferences: TravelPreferences): number {
  return preferences.durationDays ?? city.recommendedDays?.min ?? ENGINE_CONFIG.defaultTripDays;
}

/** Estimated whole-trip cost for one person (TRY), or null when the city has no price. */
export function estimateTripCost(city: City, days: number): number | null {
  if (city.tripCost === undefined) {
    return null;
  }
  return city.tripCost.travelPerPerson + days * city.tripCost.dailyPerPerson;
}

/** Whether the city is in one of the chosen areas (or none were chosen). */
export function isInAreas(city: City, { areas }: TripFilters): boolean {
  return areas === undefined || areas.length === 0 || areas.includes(city.destinationArea);
}

/**
 * Whether the trip fits the budget. With a budget set, a city without a price does not, since
 * it cannot be shown to fit.
 */
export function isWithinBudget(
  city: City,
  { budgetAmount }: TripFilters,
  preferences: TravelPreferences,
): boolean {
  if (budgetAmount === undefined) {
    return true;
  }
  const cost = estimateTripCost(city, tripDays(city, preferences));
  return cost !== null && cost <= budgetAmount;
}
