import { z } from 'zod';

import {
  blurhashSchema,
  contentKeySchema,
  coordinatesSchema,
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

/** A neighbourhood to stay in and what it is like. */
const staySchema = z.object({
  id: idSchema,
  nameKey: contentKeySchema,
  conceptKey: contentKeySchema,
});

/** What a local taste is: something to eat or something to drink. */
export const DISH_KINDS = ['food', 'drink'] as const;

/** A local food or drink worth trying. */
const dishSchema = z.object({
  id: idSchema,
  kind: z.enum(DISH_KINDS),
  nameKey: contentKeySchema,
  descriptionKey: contentKeySchema,
  imageUrl: httpsUrlSchema.optional(),
});

export const RESTAURANT_KINDS = ['restaurant', 'cafe', 'bakery', 'bar'] as const;

/** A well-known place to eat or drink. Its position is not stored: the maps app finds it. */
const restaurantSchema = z.object({
  id: idSchema,
  kind: z.enum(RESTAURANT_KINDS),
  name: z.string().trim().min(1),
  areaKey: contentKeySchema,
  descriptionKey: contentKeySchema,
  /** What to search for in the maps app, such as "Pandeli, İstanbul". */
  mapQuery: z.string().trim().min(1),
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
  bestSeasons: uniqueArray(seasonSchema),
  recommendedDays: dayRangeSchema.optional(),
  suitableFor: uniqueArray(travelerTypeSchema).min(1),
  travelStyles: uniqueArray(travelStyleSchema).min(1),
  transportModes: uniqueArray(transportModeSchema).min(1),
  highlightExperienceIds: uniqueArray(idSchema),
  /** Best areas to stay in, best first. Missing means not known yet. */
  stays: uniqueById(staySchema).max(3).optional(),
  /** Local foods and drinks to try. Missing means not known yet. */
  dishes: uniqueById(dishSchema).max(8).optional(),
  /** Well-known places to eat and drink. Missing means not known yet. */
  restaurants: uniqueById(restaurantSchema).max(4).optional(),
  routeIds: uniqueArray(idSchema),
});

export type City = z.infer<typeof citySchema>;
export type CityInput = z.input<typeof citySchema>;
export type DayRange = z.infer<typeof dayRangeSchema>;
export type Stay = z.infer<typeof staySchema>;
export type Dish = z.infer<typeof dishSchema>;
export type DishKind = Dish['kind'];
export type Restaurant = z.infer<typeof restaurantSchema>;
export type RestaurantInput = z.input<typeof restaurantSchema>;
export type RestaurantKind = Restaurant['kind'];
