import { z } from 'zod';

import {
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
  durationDays: z.int().min(1).max(MAX_TRIP_DAYS).optional(),
  travelers: travelerTypeSchema.optional(),
  travelStyle: travelStyleSchema.optional(),
  season: seasonSchema.optional(),
  transport: transportModeSchema.optional(),
  departureCity: z.string().trim().min(1).optional(),
});

/**
 * Hard limits. Unlike preferences they do not score: a city outside the chosen areas comes
 * up only when nothing is inside. Empty means no limit.
 */
export const tripFiltersSchema = z.object({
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
