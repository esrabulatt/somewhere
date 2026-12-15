import { z } from 'zod';

import {
  blurhashSchema,
  contentKeySchema,
  coordinatesSchema,
  currencySchema,
  destinationAreaSchema,
  httpsUrlSchema,
  idSchema,
  seasonSchema,
  transportModeSchema,
  travelerTypeSchema,
  travelStyleSchema,
  uniqueArray,
  uniqueById,
} from './common.schema';

const vibeScoreSchema = z.int().min(0).max(100);

/**
 * Backend estimate of a whole trip for one person: the return journey (from the user's
 * departure city, or a typical one) plus accommodation, food and local spending per day.
 */
const tripCostSchema = z.object({
  currency: currencySchema,
  travelPerPerson: z.int().min(0),
  dailyPerPerson: z.int().positive(),
});

/** A neighbourhood to stay in, what it is like, and a typical price for one night. */
const staySchema = z.object({
  id: idSchema,
  nameKey: contentKeySchema,
  conceptKey: contentKeySchema,
  /** Average price of a night for a double room. */
  nightlyPrice: z.object({ currency: currencySchema, amount: z.int().positive() }),
});

/** A local dish worth trying. */
const dishSchema = z.object({
  id: idSchema,
  nameKey: contentKeySchema,
  descriptionKey: contentKeySchema,
});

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
  destinationArea: destinationAreaSchema,
  coordinates: coordinatesSchema,
  coverImageUrl: httpsUrlSchema,
  blurhash: blurhashSchema.optional(),
  summaryKey: contentKeySchema,
  vibeScores: z.record(idSchema, vibeScoreSchema),
  /** Missing means the price is not known; such cities are left out of budget searches. */
  tripCost: tripCostSchema.optional(),
  bestSeasons: uniqueArray(seasonSchema),
  recommendedDays: dayRangeSchema.optional(),
  suitableFor: uniqueArray(travelerTypeSchema).min(1),
  travelStyles: uniqueArray(travelStyleSchema).min(1),
  transportModes: uniqueArray(transportModeSchema).min(1),
  highlightExperienceIds: uniqueArray(idSchema),
  /** Best areas to stay in, best first. Missing means not known yet. */
  stays: uniqueById(staySchema).max(3).optional(),
  /** Local dishes to try. Missing means not known yet. */
  dishes: uniqueById(dishSchema).max(4).optional(),
  routeIds: uniqueArray(idSchema),
});

export type City = z.infer<typeof citySchema>;
export type CityInput = z.input<typeof citySchema>;
export type DayRange = z.infer<typeof dayRangeSchema>;
export type TripCost = z.infer<typeof tripCostSchema>;
export type Stay = z.infer<typeof staySchema>;
export type Dish = z.infer<typeof dishSchema>;
