import { ENGINE_CONFIG } from './config';
import { checkPreferences } from './preferenceChecks';
import { vibeFit, weightedVibeScore } from './scoreCity';
import { estimateTripCost, isInAreas, isWithinBudget, tripDays } from './tripFilters';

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
    // Either an even spread of moderate scores, or only the nearest thing to the picks.
    const isMatch = weightedVibeScore(city, input.selectedVibes) >= ENGINE_CONFIG.minVibeScore;
    reasons.push({
      key: isMatch ? 'recommendations.why.balancedMix' : 'recommendations.why.closestMatch',
      params: {},
    });
  }

  if (!isInAreas(city, input.filters)) {
    caveats.push({ key: 'recommendations.caveat.outsideAreas', params: {} });
  }
  if (input.filters.budgetAmount !== undefined) {
    const days = tripDays(city, input.preferences);
    const estimate = estimateTripCost(city, days);
    if (estimate !== null) {
      const params = { estimate, days };
      if (isWithinBudget(city, input.filters, input.preferences)) {
        reasons.push({ key: 'recommendations.why.withinBudget', params });
      } else {
        caveats.push({ key: 'recommendations.caveat.overBudget', params });
      }
    }
  }

  for (const { isMatch, explanation } of checkPreferences(city, input.preferences)) {
    if (explanation) {
      (isMatch ? reasons : caveats).push(explanation);
    }
  }
  return { matchedVibes, reasons, caveats };
}
