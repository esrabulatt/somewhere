/**
 * Tuning of the trip calculator. The city's `tripCost` is one person's typical trip; these
 * factors turn it into the user's choices. Illustrative until the backend prices each option.
 */
export const PLANNER_CONFIG = {
  /** Return journey relative to the city's typical `travelPerPerson`. */
  transportFactor: { ground: 0.7, flight: 1.3 },
  /** Room price relative to the city's average nightly price. */
  stayFactor: { economy: 0.6, boutique: 1, luxury: 2.2 },
  /** Share of `dailyPerPerson` spent on food and getting around (the rest is the bed). */
  spendingShare: 0.5,
  peoplePerRoom: 2,
  /** Amounts are rounded to this many lira so the total does not jitter. */
  roundTo: 100,
  /** The day plan covers at most this many days of the route. */
  maxPlanDays: 2,
  /** Day parts start at these hours (24 h). */
  noonFromHour: 12,
  eveningFromHour: 17,
} as const;
