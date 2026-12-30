import { useEffect } from 'react';

import { Image } from 'expo-image';

import { repository } from '@/data';
import { logger } from '@/shared/utils';
import { useJourneyStore } from '@/store';

/** Reads everything the plan of a city needs, which also keeps it, and downloads the photos. */
async function keepOnPhone(cityId: string): Promise<void> {
  const [city, experiences] = await Promise.all([
    repository.getCityById(cityId),
    repository.getExperiencesByCity(cityId),
    repository.getRoutesByCity(cityId),
  ]);
  if (city === null) {
    return;
  }
  const photos = [
    city.coverImageUrl,
    ...experiences.map((experience) => experience.imageUrl),
    ...(city.dishes ?? []).flatMap((dish) => dish.imageUrl ?? []),
  ];
  // One by one: a photo that fails must not stop the others.
  await Promise.all(photos.map((url) => Image.prefetch(url, 'disk')));
}

/**
 * Gets the active journey ready for a place without internet: when the user adds it, and
 * again each time the app opens. Photos already on the phone are not downloaded again.
 */
export function useOfflineJourney(): void {
  const cityId = useJourneyStore((state) => state.activeCityId);
  useEffect(() => {
    if (cityId !== null) {
      keepOnPhone(cityId).catch((error: unknown) =>
        logger.warn('The journey could not be prepared for offline use', error),
      );
    }
  }, [cityId]);
}
