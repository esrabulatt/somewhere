import { CITY_GUIDES } from './cityGuides';
import { unsplashImageUrl, wikimediaImageUrl } from './helpers';
import { WORLD_COVER_PHOTOS } from './worldPhotos';

import type { CityInput } from '@/data/schemas';

type CityDraft = Omit<CityInput, 'summaryKey' | 'coverImageUrl'>;

/** Each city's cover: an Unsplash photo of the place itself (credited in the README). */
const COVER_PHOTOS: Record<string, string> = {
  kas: 'photo-1660675587832-4dc3ae3147a4',
  bozcaada: 'photo-1624454526190-a5afc598fdbf',
  ayvalik: 'photo-1683488721249-6accf6b578f7',
  mardin: 'photo-1646146013124-e78f97c43593',
  safranbolu: 'photo-1678719887881-a897f3823e29',
  istanbul: 'photo-1752272140468-870fad593d5e',
  bodrum: 'photo-1760197045829-221c11482607',
  ayder: 'photo-1540063366917-7b9d9a911efb',
  kapadokya: 'photo-1787117230742-4ca4f2ac8bfa',
  fethiye: 'photo-1641630649458-13135455aaf7',
  gokceada: 'photo-1691262276554-95998686689a',
  izmir: 'photo-1701428588034-5893b2512a68',
  kotor: 'photo-1614122027743-50a9e6e8002f',
  sarajevo: 'photo-1634817819320-c193d2127241',
  lisbon: 'photo-1792537610075-947c25f7d970',
  tbilisi: 'photo-1784889760780-4a1aa7de9251',
};

function coverPhoto(cityId: string): string {
  const photoId = COVER_PHOTOS[cityId];
  if (photoId !== undefined) {
    return unsplashImageUrl(photoId);
  }
  const path = WORLD_COVER_PHOTOS[cityId];
  if (path === undefined) {
    throw new Error(`No cover photo for mock city "${cityId}"`);
  }
  return wikimediaImageUrl(path);
}

/** Stays and dishes from `CITY_GUIDES`, with their content keys filled in. */
function guide(cityId: string): Pick<CityInput, 'stays' | 'dishes'> {
  const entry = CITY_GUIDES[cityId];
  if (entry === undefined) {
    return {};
  }
  const base = `cities.${cityId}`;
  return {
    stays: entry.stays.map(([id, amount]) => ({
      id,
      nameKey: `${base}.stays.${id}.name`,
      conceptKey: `${base}.stays.${id}.concept`,
      nightlyPrice: { currency: 'TRY', amount },
    })),
    dishes: entry.dishes.map((id) => ({
      id,
      nameKey: `${base}.dishes.${id}.name`,
      descriptionKey: `${base}.dishes.${id}.description`,
    })),
  };
}

/** Fills in what every city shares: its texts, guide and cover photo. */
export function city(draft: CityDraft): CityInput {
  return {
    ...draft,
    ...guide(draft.id),
    summaryKey: `cities.${draft.id}.summary`,
    coverImageUrl: coverPhoto(draft.id),
  };
}
