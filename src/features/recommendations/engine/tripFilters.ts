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

/**
 * Whether a city may be recommended at all. Outside the chosen areas, or over budget, it is
 * left out; with a budget set, a city without a price is left out too, since it cannot be
 * shown to fit.
 */
export function passesFilters(
  city: City,
  filters: TripFilters,
  preferences: TravelPreferences,
): boolean {
  const { areas, budgetAmount } = filters;
  if (areas !== undefined && areas.length > 0 && !areas.includes(city.destinationArea)) {
    return false;
  }
  if (budgetAmount === undefined) {
    return true;
  }
  const cost = estimateTripCost(city, tripDays(city, preferences));
  return cost !== null && cost <= budgetAmount;
}
