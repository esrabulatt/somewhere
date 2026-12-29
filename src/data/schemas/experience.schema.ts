import { z } from 'zod';

import {
  blurhashSchema,
  contentKeySchema,
  coordinatesSchema,
  httpsUrlSchema,
  idSchema,
  placeAccessSchema,
  uniqueArray,
} from './common.schema';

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
  coordinates: coordinatesSchema,
  access: placeAccessSchema.optional(),
  tipsKeys: uniqueArray(contentKeySchema),
});

export type Experience = z.infer<typeof experienceSchema>;
export type ExperienceInput = z.input<typeof experienceSchema>;
