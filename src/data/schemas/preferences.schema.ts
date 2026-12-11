import { z } from 'zod';

import {
  budgetLevelSchema,
  idSchema,
  seasonSchema,
  transportModeSchema,
  travelerTypeSchema,
  travelStyleSchema,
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

/** What the user asks for: vibes in priority order (first = most important) plus details. */
export const recommendationRequestSchema = z.object({
  selectedVibes: z.array(idSchema),
  preferences: travelPreferencesSchema,
});

export type TravelPreferences = z.infer<typeof travelPreferencesSchema>;
export type RecommendationRequest = z.infer<typeof recommendationRequestSchema>;
