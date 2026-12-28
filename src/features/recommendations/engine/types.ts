import type {
  City,
  Season,
  TransportMode,
  TravelerType,
  TravelStyle,
  TravelPreferences,
  TripFilters,
  VibeId,
} from '@/data/schemas';

export type RecommendationInput = {
  /** In priority order; the first one matters most. */
  selectedVibes: readonly VibeId[];
  preferences?: TravelPreferences;
  /** Limits: cities outside them come up only when nothing is inside (see `SearchLimit`). */
  filters?: TripFilters;
};

type VibeParams = { vibe: VibeId; score: number };

/**
 * One line of "Why this city?". The engine only returns an i18n key and raw values (ids,
 * numbers); the UI turns the ids into labels and translates. Keys live under
 * `recommendations.why` (reasons) and `recommendations.caveat` (things that may not fit).
 */
export type Explanation =
  | { key: 'recommendations.why.strongVibe' | 'recommendations.why.goodVibe'; params: VibeParams }
  | { key: 'recommendations.caveat.weakVibe'; params: VibeParams }
  | { key: 'recommendations.why.balancedMix'; params: Record<string, never> }
  | {
      key: 'recommendations.why.seasonMatch' | 'recommendations.caveat.seasonMismatch';
      params: { season: Season };
    }
  | {
      key: 'recommendations.why.durationMatch' | 'recommendations.caveat.durationMismatch';
      params: { min: number; max: number };
    }
  | {
      key: 'recommendations.why.travelersMatch' | 'recommendations.caveat.travelersMismatch';
      params: { travelers: TravelerType };
    }
  | {
      key: 'recommendations.why.styleMatch' | 'recommendations.caveat.styleMismatch';
      params: { style: TravelStyle };
    }
  | { key: 'recommendations.caveat.transportMismatch'; params: { transport: TransportMode } }
  | { key: 'recommendations.why.closestMatch'; params: Record<string, never> }
  | { key: 'recommendations.caveat.outsideAreas'; params: Record<string, never> }
  | {
      key: 'recommendations.why.withinBudget' | 'recommendations.caveat.overBudget';
      /** `estimate` is the whole trip for one person in TRY, over `days` days. */
      params: { estimate: number; days: number };
    };

export type ExplanationKey = Explanation['key'];

export type CityScore = {
  /** Final 0-100 match shown to the user. */
  matchScore: number;
  /** Weighted vibe fit, 0-100. */
  vibeScore: number;
  /** Average preference fit, or null when no preference applied. */
  preferenceScore: number | null;
  /** Fit of the first (most important) vibe, used to break ties. */
  primaryVibeScore: number;
};

/**
 * What a search asks for: a minimum fit for the picked vibes, a budget and areas. When no
 * city meets them all, the closest ones are recommended and say which they miss.
 */
export type SearchLimit = 'vibes' | 'budget' | 'areas';

export type RecommendationResult = CityScore & {
  city: City;
  /** The limits this result misses; empty for a full match, the same for the whole list. */
  relaxed: readonly SearchLimit[];
  /** Picked vibes this city fits well, in priority order. */
  matchedVibes: VibeId[];
  reasons: Explanation[];
  caveats: Explanation[];
  /** Whole trip for one person (TRY) over `days` days, or null when the city has no price. */
  estimate: TripEstimate | null;
};

export type TripEstimate = { amount: number; days: number };
