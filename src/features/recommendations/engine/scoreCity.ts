import { clamp } from '@/shared/utils';

import { ENGINE_CONFIG, FULL_SCORE } from './config';
import { checkPreferences } from './preferenceChecks';

import type { NormalizedInput } from './normalizeInput';
import type { CityScore } from './types';
import type { City, VibeId } from '@/data/schemas';

/** A city's fit for one vibe; a vibe missing from its scores counts as no fit. */
export function vibeFit(city: City, vibeId: VibeId): number {
  return city.vibeScores[vibeId] ?? 0;
}

/** The city's fit for all the picked vibes, the first ones counting more. */
export function weightedVibeScore(city: City, selectedVibes: readonly VibeId[]): number {
  const weights = ENGINE_CONFIG.vibeOrderWeights[selectedVibes.length - 1] ?? [];
  return selectedVibes.reduce(
    (total, vibeId, index) => total + vibeFit(city, vibeId) * (weights[index] ?? 0),
    0,
  );
}

function average(values: readonly number[]): number | null {
  return values.length === 0 ? null : values.reduce((sum, value) => sum + value, 0) / values.length;
}

/**
 * Scores one city: 70% weighted vibe fit + 30% average preference fit (vibes alone count
 * 100% when no preference applies). Returns null when the city is eliminated, i.e. its vibe
 * fit is below `minVibeScore` or nothing was selected.
 */
export function scoreCity(
  city: City,
  input: NormalizedInput,
  minVibeScore: number = ENGINE_CONFIG.minVibeScore,
): CityScore | null {
  const [primaryVibe] = input.selectedVibes;
  if (primaryVibe === undefined) {
    return null;
  }
  const vibeScore = weightedVibeScore(city, input.selectedVibes);
  if (vibeScore < minVibeScore) {
    return null;
  }
  const preferenceScore = average(checkPreferences(city, input.preferences).map((c) => c.score));
  const total =
    preferenceScore === null
      ? vibeScore
      : vibeScore * ENGINE_CONFIG.vibeWeight + preferenceScore * ENGINE_CONFIG.preferenceWeight;
  return {
    matchScore: Math.round(clamp(0, FULL_SCORE, total)),
    vibeScore: Math.round(vibeScore),
    preferenceScore: preferenceScore === null ? null : Math.round(preferenceScore),
    primaryVibeScore: vibeFit(city, primaryVibe),
  };
}
