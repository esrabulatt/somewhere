import { z } from 'zod';

import {
  budgetLevelSchema,
  destinationAreaSchema,
  idSchema,
  seasonSchema,
  transportModeSchema,
  travelerTypeSchema,
  travelStyleSchema,
  uniqueArray,
} from './common.schema';

export const MAX_TRIP_DAYS = 30;

/**
 * Optional trip details (guide §5.2 / §8). Every field may be left empty; an empty field
 * simply does not take part in matching. `departureCity` is part of the backend contract
 * but the mock catalogue has no travel times yet, so the local engine ignores it.
 */
export const travelPreferencesSchema = z.object({
  budget: budgetLevelSchema.optional(),
  durationDays: z.int().min(1).max(MAX_TRIP_DAYS).optional(),
  travelers: travelerTypeSchema.optional(),
  travelStyle: travelStyleSchema.optional(),
  season: seasonSchema.optional(),
  transport: transportModeSchema.optional(),
  departureCity: z.string().trim().min(1).optional(),
});

/** Upper bound of a typed budget (TRY), only to reject typos such as an extra zero run. */
export const MAX_BUDGET_AMOUNT = 10_000_000;

/**
 * Hard limits chosen before the vibes. Unlike preferences they do not score: a city over
 * budget or outside the chosen areas is not recommended at all. Empty means no limit.
 */
export const tripFiltersSchema = z.object({
  /** Whole trip for one person, in TRY: travel, accommodation and daily spending. */
  budgetAmount: z.int().positive().max(MAX_BUDGET_AMOUNT).optional(),
  areas: uniqueArray(destinationAreaSchema).optional(),
});

/** What the user asks for: vibes in priority order (first = most important) plus details. */
export const recommendationRequestSchema = z.object({
  selectedVibes: z.array(idSchema),
  preferences: travelPreferencesSchema,
  filters: tripFiltersSchema.optional(),
});

export type TravelPreferences = z.infer<typeof travelPreferencesSchema>;
export type TripFilters = z.infer<typeof tripFiltersSchema>;
export type RecommendationRequest = z.infer<typeof recommendationRequestSchema>;
