import { z } from 'zod';

import {
  blurhashSchema,
  contentKeySchema,
  coordinatesSchema,
  httpsUrlSchema,
  idSchema,
  uniqueArray,
} from './common.schema';

/** 0 = free, 3 = expensive. */
export const PRICE_LEVELS = [0, 1, 2, 3] as const;

/** A single thing to do in a city (a tour, a beach, a market). */
export const experienceSchema = z.object({
  id: idSchema,
  cityId: idSchema,
  vibeIds: uniqueArray(idSchema).min(1),
  titleKey: contentKeySchema,
  descriptionKey: contentKeySchema,
  imageUrl: httpsUrlSchema,
  blurhash: blurhashSchema.optional(),
  durationMinutes: z.int().positive(),
  priceLevel: z.literal(PRICE_LEVELS),
  coordinates: coordinatesSchema,
  tipsKeys: uniqueArray(contentKeySchema),
});

export type Experience = z.infer<typeof experienceSchema>;
export type ExperienceInput = z.input<typeof experienceSchema>;
export type PriceLevel = Experience['priceLevel'];
