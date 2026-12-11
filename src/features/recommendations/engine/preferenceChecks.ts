import { BUDGET_LEVELS } from '@/data/schemas';

import { ENGINE_CONFIG, FULL_SCORE } from './config';

import type { Explanation } from './types';
import type { City, TravelPreferences } from '@/data/schemas';

/** How one filled-in preference fits a city. */
export type PreferenceCheck = {
  score: number;
  isMatch: boolean;
  /** Null when the outcome is not worth mentioning. */
  explanation: Explanation | null;
};

function listCheck(isMatch: boolean, match: Explanation, miss: Explanation): PreferenceCheck {
  return isMatch
    ? { score: FULL_SCORE, isMatch, explanation: match }
    : { score: ENGINE_CONFIG.listMissScore, isMatch, explanation: miss };
}

function budgetCheck(
  city: City,
  budget: NonNullable<TravelPreferences['budget']>,
): PreferenceCheck {
  const distance = Math.abs(
    BUDGET_LEVELS.indexOf(city.budgetLevel) - BUDGET_LEVELS.indexOf(budget),
  );
  const score = ENGINE_CONFIG.budgetScoreByDistance[distance] ?? 0;
  const isMatch = distance === 0;
  const params = { budget: city.budgetLevel };
  return {
    score,
    isMatch,
    explanation: isMatch
      ? { key: 'recommendations.why.budgetMatch', params }
      : { key: 'recommendations.caveat.budgetMismatch', params },
  };
}

function durationCheck(city: City, days: number): PreferenceCheck | null {
  const range = city.recommendedDays;
  if (!range) {
    // Unknown for this city: it neither helps nor hurts.
    return null;
  }
  const params = { min: range.min, max: range.max };
  return listCheck(
    days >= range.min && days <= range.max,
    { key: 'recommendations.why.durationMatch', params },
    { key: 'recommendations.caveat.durationMismatch', params },
  );
}

/**
 * One check per preference the user filled in and the city has data for. Season,
 * travellers, travel style and transport are list matches (100 when offered, else
 * `listMissScore`); budget scores by distance; duration must fall in the city's range.
 */
export function checkPreferences(city: City, preferences: TravelPreferences): PreferenceCheck[] {
  const { budget, durationDays, season, travelers, travelStyle, transport } = preferences;
  const checks: (PreferenceCheck | null)[] = [
    budget === undefined ? null : budgetCheck(city, budget),
    durationDays === undefined ? null : durationCheck(city, durationDays),
    season === undefined
      ? null
      : listCheck(
          city.bestSeasons.includes(season),
          { key: 'recommendations.why.seasonMatch', params: { season } },
          { key: 'recommendations.caveat.seasonMismatch', params: { season } },
        ),
    travelers === undefined
      ? null
      : listCheck(
          city.suitableFor.includes(travelers),
          { key: 'recommendations.why.travelersMatch', params: { travelers } },
          { key: 'recommendations.caveat.travelersMismatch', params: { travelers } },
        ),
    travelStyle === undefined
      ? null
      : listCheck(
          city.travelStyles.includes(travelStyle),
          { key: 'recommendations.why.styleMatch', params: { style: travelStyle } },
          { key: 'recommendations.caveat.styleMismatch', params: { style: travelStyle } },
        ),
    transport === undefined ? null : transportCheck(city, transport),
  ];
  return checks.filter((check) => check !== null);
}

function transportCheck(
  city: City,
  transport: NonNullable<TravelPreferences['transport']>,
): PreferenceCheck {
  // Reaching a city the way you want is expected, so only a mismatch is worth mentioning.
  return city.transportModes.includes(transport)
    ? { score: FULL_SCORE, isMatch: true, explanation: null }
    : {
        score: ENGINE_CONFIG.listMissScore,
        isMatch: false,
        explanation: { key: 'recommendations.caveat.transportMismatch', params: { transport } },
      };
}
