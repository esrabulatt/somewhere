export {
  BUDGET_LEVELS,
  SEASONS,
  TRANSPORT_MODES,
  TRAVEL_STYLES,
  TRAVELER_TYPES,
} from '@/data/schemas';

/** Trip lengths offered as choices, stored as a day count the engine can compare. */
export const DURATION_OPTIONS = [2, 4, 7] as const;
export type DurationOption = (typeof DURATION_OPTIONS)[number];

/** Weekend ≈ 2 days, "3–5 days" ≈ 4, "a week+" ≈ 7. */
export const DURATION_LABELS: Record<DurationOption, 'weekend' | 'short' | 'week'> = {
  2: 'weekend',
  4: 'short',
  7: 'week',
};
