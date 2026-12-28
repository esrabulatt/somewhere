import { BLURHASH, unsplashImageUrl } from './helpers';

import type { Palette } from './helpers';
import type { VibeInput } from '@/data/schemas';

function vibe(
  id: string,
  icon: string,
  colorToken: string,
  palette: Palette,
  photoId: string,
): VibeInput {
  return {
    id,
    titleKey: `vibes.${id}.title`,
    descriptionKey: `vibes.${id}.description`,
    icon,
    imageUrl: unsplashImageUrl(photoId),
    blurhash: BLURHASH[palette],
    colorToken,
  };
}

/** Every experience a city is scored on. The home screen offers the ones in `HOME_VIBE_IDS`. */
export const vibes: VibeInput[] = [
  vibe('sea', 'water-outline', 'sea', 'sea', 'photo-1524946274118-e7680e33ccc5'),
  vibe('nightlife', 'musical-notes-outline', 'nightlife', 'night', 'photo-1563138216-8ff2e182ccbd'),
  vibe('culture', 'library-outline', 'culture', 'stone', 'photo-1700546322807-4dae67d820b0'),
  vibe('nature', 'leaf-outline', 'nature', 'forest', 'photo-1536048810607-3dc7f86981cb'),
  vibe('food', 'restaurant-outline', 'food', 'market', 'photo-1728364283053-b1e2abe71611'),
  vibe('romantic', 'heart-outline', 'romantic', 'sunset', 'photo-1575388104683-e076ee9ccaa0'),
  vibe('wellness', 'flower-outline', 'wellness', 'turquoise', 'photo-1544843776-7c98a52e08a4'),
  vibe('shopping', 'bag-handle-outline', 'shopping', 'city', 'photo-1568592014308-076036f4f4b4'),
  vibe('local-life', 'people-outline', 'localLife', 'olive', 'photo-1770162151467-cd1465c79aed'),
  vibe(
    'photography',
    'camera-outline',
    'photography',
    'valley',
    'photo-1699519324068-8cade0601b53',
  ),
  vibe(
    'adventure',
    'trail-sign-outline',
    'adventure',
    'valley',
    'photo-1699519324068-8cade0601b53',
  ),
  vibe(
    'city-discovery',
    'business-outline',
    'cityDiscovery',
    'city',
    'photo-1792537610075-947c25f7d970',
  ),
];
