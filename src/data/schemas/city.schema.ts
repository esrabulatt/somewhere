import { z } from 'zod';

import {
  blurhashSchema,
  budgetLevelSchema,
  contentKeySchema,
  coordinatesSchema,
  httpsUrlSchema,
  idSchema,
  seasonSchema,
  transportModeSchema,
  travelerTypeSchema,
  travelStyleSchema,
  uniqueArray,
} from './common.schema';

const vibeScoreSchema = z.int().min(0).max(100);

const dayRangeSchema = z
  .object({ min: z.int().positive(), max: z.int().positive() })
  .refine((range) => range.min <= range.max, { message: 'min must not exceed max' });

/**
 * A destination. `vibeScores` maps vibe ids to a 0-100 fit; a vibe missing from the map
 * counts as no fit. Optional or empty fields mean "information not available" and must be
 * shown as such, never filled with guessed values.
 */
export const citySchema = z.object({
  id: idSchema,
  name: z.string().trim().min(1),
  /** ISO 3166-1 alpha-2; the display name comes from the content locale files. */
  countryCode: z.string().regex(/^[A-Z]{2}$/),
  region: z.string().trim().min(1),
  coordinates: coordinatesSchema,
  coverImageUrl: httpsUrlSchema,
  blurhash: blurhashSchema.optional(),
  summaryKey: contentKeySchema,
  vibeScores: z.record(idSchema, vibeScoreSchema),
  budgetLevel: budgetLevelSchema,
  bestSeasons: uniqueArray(seasonSchema),
  recommendedDays: dayRangeSchema.optional(),
  suitableFor: uniqueArray(travelerTypeSchema).min(1),
  travelStyles: uniqueArray(travelStyleSchema).min(1),
  transportModes: uniqueArray(transportModeSchema).min(1),
  highlightExperienceIds: uniqueArray(idSchema),
  routeIds: uniqueArray(idSchema),
});

export type City = z.infer<typeof citySchema>;
export type CityInput = z.input<typeof citySchema>;
export type DayRange = z.infer<typeof dayRangeSchema>;
