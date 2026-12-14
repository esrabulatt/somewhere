/** Tunable numbers of the matching algorithm. Scores are on a 0-100 scale. */
export const ENGINE_CONFIG = {
  /** Share of the final score that comes from vibes when preferences are given. */
  vibeWeight: 0.7,
  preferenceWeight: 0.3,
  /** Weights by pick order, indexed by how many vibes were picked (1-3). */
  vibeOrderWeights: [[1], [0.6, 0.4], [0.5, 0.3, 0.2]],
  /** Cities whose weighted vibe score falls below this are not recommended at all. */
  minVibeScore: 40,
  /** A single vibe at or above this is called out as a strong match. */
  strongVibeScore: 80,
  /** A single vibe at or above this counts as matched. */
  goodVibeScore: 60,
  /** Fit of a list-based preference (season, travellers…) that the city does not offer. */
  listMissScore: 30,
  /** Fit of a budget that is this many levels away, by distance 0, 1, 2. */
  budgetScoreByDistance: [100, 50, 0],
  maxResults: 10,
  /** Trip length used to price a city when neither the user nor the city gives one. */
  defaultTripDays: 3,
} as const;

export const FULL_SCORE = 100;
