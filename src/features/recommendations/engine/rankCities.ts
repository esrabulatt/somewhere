import { buildExplanation } from './buildExplanation';
import { ENGINE_CONFIG } from './config';
import { normalizeInput } from './normalizeInput';
import { scoreCity } from './scoreCity';
import { estimateTripCost, passesFilters, tripDays } from './tripFilters';

import type { CityScore, RecommendationInput, RecommendationResult, TripEstimate } from './types';
import type { City, TravelPreferences } from '@/data/schemas';

type Scored = CityScore & { city: City };

function compare(a: Scored, b: Scored): number {
  return (
    b.matchScore - a.matchScore ||
    b.primaryVibeScore - a.primaryVibeScore ||
    a.city.name.localeCompare(b.city.name, 'tr')
  );
}

/**
 * Cities outside the trip filters (areas, budget) are dropped first. Then best matches
 * first, at most `maxResults`. Ties go to the stronger first vibe, then to
 * alphabetical order. No selected vibe is a valid input and simply yields no results.
 */
export function rankCities(
  cities: readonly City[],
  input: RecommendationInput,
): RecommendationResult[] {
  const normalized = normalizeInput(input);
  const scored: Scored[] = [];
  for (const city of cities) {
    if (!passesFilters(city, normalized.filters, normalized.preferences)) {
      continue;
    }
    const score = scoreCity(city, normalized);
    if (score) {
      scored.push({ ...score, city });
    }
  }
  return scored
    .sort(compare)
    .slice(0, ENGINE_CONFIG.maxResults)
    .map((entry) => ({
      ...entry,
      ...buildExplanation(entry.city, normalized),
      estimate: estimateFor(entry.city, normalized.preferences),
    }));
}

function estimateFor(city: City, preferences: TravelPreferences): TripEstimate | null {
  const days = tripDays(city, preferences);
  const amount = estimateTripCost(city, days);
  return amount === null ? null : { amount, days };
}
