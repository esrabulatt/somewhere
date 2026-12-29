import { EXPERIENCE_PHOTOS } from './experiencePhotos';
import { BLURHASH, wikimediaImageUrl } from './helpers';
import { WORLD_EXPERIENCE_PHOTOS } from './worldPhotos';

import type { Palette } from './helpers';
import type { Coordinates, ExperienceInput, PriceLevel } from '@/data/schemas';

type ExperienceDraft = {
  minutes: number;
  price: PriceLevel;
  at: Coordinates;
  palette: Palette;
  tips?: number;
};

const DEFAULT_TIP_COUNT = 2;

/** Fills in what follows from the id: the texts and the photo. */
export function experience(
  id: string,
  cityId: string,
  vibeIds: string[],
  draft: ExperienceDraft,
): ExperienceInput {
  const photo = EXPERIENCE_PHOTOS[id] ?? WORLD_EXPERIENCE_PHOTOS[id];
  if (photo === undefined) {
    throw new Error(`No photo for the experience "${id}"`);
  }
  const tipCount = draft.tips ?? DEFAULT_TIP_COUNT;
  return {
    id,
    cityId,
    vibeIds,
    titleKey: `experiences.${id}.title`,
    descriptionKey: `experiences.${id}.description`,
    tipsKeys: Array.from({ length: tipCount }, (_, i) => `experiences.${id}.tips.${i + 1}`),
    imageUrl: wikimediaImageUrl(photo),
    blurhash: BLURHASH[draft.palette],
    durationMinutes: draft.minutes,
    priceLevel: draft.price,
    coordinates: draft.at,
  };
}
