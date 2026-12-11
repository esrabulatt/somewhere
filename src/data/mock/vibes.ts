import { BLURHASH, placeholderImageUrl } from './helpers';

import type { Palette } from './helpers';
import type { VibeInput } from '@/data/schemas';

function vibe(id: string, icon: string, colorToken: string, palette: Palette): VibeInput {
  return {
    id,
    titleKey: `vibes.${id}.title`,
    descriptionKey: `vibes.${id}.description`,
    icon,
    imageUrl: placeholderImageUrl(`vibe-${id}`),
    blurhash: BLURHASH[palette],
    colorToken,
  };
}

/** Display order of the selection grid. */
export const vibes: VibeInput[] = [
  vibe('sea', 'water-outline', 'sea', 'sea'),
  vibe('nightlife', 'musical-notes-outline', 'nightlife', 'night'),
  vibe('culture', 'library-outline', 'culture', 'stone'),
  vibe('nature', 'leaf-outline', 'nature', 'forest'),
  vibe('food', 'restaurant-outline', 'food', 'market'),
  vibe('romantic', 'heart-outline', 'romantic', 'sunset'),
  vibe('wellness', 'flower-outline', 'wellness', 'turquoise'),
  vibe('shopping', 'bag-handle-outline', 'shopping', 'city'),
  vibe('local-life', 'people-outline', 'localLife', 'olive'),
  vibe('photography', 'camera-outline', 'photography', 'valley'),
];
