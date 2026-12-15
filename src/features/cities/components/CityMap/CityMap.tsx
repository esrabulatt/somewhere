import { useMemo } from 'react';

import { useTranslation } from 'react-i18next';

import { useCityExperiences } from '@/features/experiences';
import { useContentTranslation } from '@/lib';
import { PlaceMap, Section } from '@/shared/ui';

import type { City } from '@/data';
import type { MapPoint } from '@/shared/ui';

/** The city's experiences as pins; just the city centre until (or unless) they load. */
export function CityMap({ city }: { city: City }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const { data: experiences } = useCityExperiences(city.id);
  const points = useMemo<MapPoint[]>(() => {
    if (experiences === undefined || experiences.length === 0) {
      return [{ id: city.id, title: city.name, coordinates: city.coordinates }];
    }
    return experiences.map((experience) => ({
      id: experience.id,
      title: tc(experience.titleKey),
      coordinates: experience.coordinates,
    }));
  }, [city, experiences, tc]);

  return (
    <Section title={t('city.sections.map')}>
      <PlaceMap
        points={points}
        center={city.coordinates}
        accessibilityLabel={t('city.mapA11y', { city: city.name, count: points.length })}
        testID="city-map"
      />
    </Section>
  );
}
