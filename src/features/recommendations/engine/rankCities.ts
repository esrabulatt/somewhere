import { buildExplanation } from './buildExplanation';
import { ENGINE_CONFIG } from './config';
import { normalizeInput } from './normalizeInput';
import { scoreCity } from './scoreCity';
import { estimateTripCost, isInAreas, isWithinBudget, tripDays } from './tripFilters';

import type { NormalizedInput } from './normalizeInput';
import type {
  CityScore,
  RecommendationInput,
  RecommendationResult,
  SearchLimit,
  TripEstimate,
} from './types';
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
 * Which limits to let go of when no city meets them all, tried in this order: a place
 * that suits the vibes but costs more is worth more than a cheap one that does not, and the
 * areas are left only when nothing else helps.
 */
const RELAXATIONS: readonly (readonly SearchLimit[])[] = [
  [],
  ['budget'],
  ['vibes'],
  ['budget', 'vibes'],
  ['areas'],
  ['areas', 'budget'],
  ['areas', 'vibes'],
  ['areas', 'budget', 'vibes'],
];

function findCities(
  cities: readonly City[],
  input: NormalizedInput,
  relaxed: readonly SearchLimit[],
): Scored[] {
  const { filters, preferences } = input;
  const minVibeScore = relaxed.includes('vibes') ? 0 : ENGINE_CONFIG.minVibeScore;
  const found: Scored[] = [];
  for (const city of cities) {
    const isAllowed =
      (relaxed.includes('areas') || isInAreas(city, filters)) &&
      (relaxed.includes('budget') || isWithinBudget(city, filters, preferences));
    const score = isAllowed ? scoreCity(city, input, minVibeScore) : null;
    if (score) {
      found.push({ ...score, city });
    }
  }
  return found;
}

/**
 * Cities inside the trip filters (areas, budget) that fit the vibes, best matches first, at
 * most `maxResults`. Ties go to the stronger first vibe, then to alphabetical order. When
 * nothing meets every limit, the nearest cities are returned instead and each says what it
 * misses (`relaxed`), so a search with a vibe never comes back empty; over budget, the
 * cheapest come first. No selected vibe is a valid input and simply yields no results.
 */
export function rankCities(
  cities: readonly City[],
  input: RecommendationInput,
): RecommendationResult[] {
  const normalized = normalizeInput(input);
  for (const relaxed of RELAXATIONS) {
    const found = findCities(cities, normalized, relaxed);
    if (found.length > 0) {
      const results = found.sort(compare).map((entry) => ({
        ...entry,
        ...buildExplanation(entry.city, normalized),
        relaxed,
        estimate: estimateFor(entry.city, normalized.preferences),
      }));
      if (relaxed.includes('budget')) {
        results.sort((a, b) => (a.estimate?.amount ?? Infinity) - (b.estimate?.amount ?? Infinity));
      }
      return results.slice(0, ENGINE_CONFIG.maxResults);
    }
  }
  return [];
}

function estimateFor(city: City, preferences: TravelPreferences): TripEstimate | null {
  const days = tripDays(city, preferences);
  const amount = estimateTripCost(city, days);
  return amount === null ? null : { amount, days };
}
