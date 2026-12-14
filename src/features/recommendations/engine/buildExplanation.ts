import { ENGINE_CONFIG } from './config';
import { checkPreferences } from './preferenceChecks';
import { vibeFit } from './scoreCity';
import { estimateTripCost, tripDays } from './tripFilters';

import type { NormalizedInput } from './normalizeInput';
import type { Explanation } from './types';
import type { City, VibeId } from '@/data/schemas';

export type CityExplanation = {
  matchedVibes: VibeId[];
  reasons: Explanation[];
  caveats: Explanation[];
};

/**
 * "Why this city?" as i18n keys plus raw params, never as text. Reasons list the picked
 * vibes the city is good at (in priority order) and the preferences it meets; caveats list
 * weak vibes and unmet preferences, so expectations stay honest.
 */
export function buildExplanation(city: City, input: NormalizedInput): CityExplanation {
  const reasons: Explanation[] = [];
  const caveats: Explanation[] = [];
  const matchedVibes: VibeId[] = [];

  for (const vibe of input.selectedVibes) {
    const score = vibeFit(city, vibe);
    if (score >= ENGINE_CONFIG.strongVibeScore) {
      reasons.push({ key: 'recommendations.why.strongVibe', params: { vibe, score } });
    } else if (score >= ENGINE_CONFIG.goodVibeScore) {
      reasons.push({ key: 'recommendations.why.goodVibe', params: { vibe, score } });
    } else if (score < ENGINE_CONFIG.minVibeScore) {
      caveats.push({ key: 'recommendations.caveat.weakVibe', params: { vibe, score } });
    }
    if (score >= ENGINE_CONFIG.goodVibeScore) {
      matchedVibes.push(vibe);
    }
  }
  if (reasons.length === 0) {
    // Passed the threshold through an even spread of moderate scores.
    reasons.push({ key: 'recommendations.why.balancedMix', params: {} });
  }

  if (input.filters.budgetAmount !== undefined) {
    const days = tripDays(city, input.preferences);
    const estimate = estimateTripCost(city, days);
    if (estimate !== null) {
      reasons.push({ key: 'recommendations.why.withinBudget', params: { estimate, days } });
    }
  }

  for (const { isMatch, explanation } of checkPreferences(city, input.preferences)) {
    if (explanation) {
      (isMatch ? reasons : caveats).push(explanation);
    }
  }
  return { matchedVibes, reasons, caveats };
}
