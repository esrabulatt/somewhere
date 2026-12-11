import { z } from 'zod';

import { blurhashSchema, contentKeySchema, httpsUrlSchema, idSchema } from './common.schema';

/**
 * A selectable experience ("vibe"). The list comes from data, so adding a vibe never needs
 * code changes. `icon` is an Ionicons glyph name; `colorToken` is a key of theme/vibeColors
 * (unknown tokens fall back to the default colour).
 */
export const vibeSchema = z.object({
  id: idSchema,
  titleKey: contentKeySchema,
  descriptionKey: contentKeySchema,
  icon: z.string().min(1),
  imageUrl: httpsUrlSchema,
  blurhash: blurhashSchema.optional(),
  colorToken: z.string().min(1),
});

export type Vibe = z.infer<typeof vibeSchema>;
export type VibeId = Vibe['id'];
export type VibeInput = z.input<typeof vibeSchema>;
