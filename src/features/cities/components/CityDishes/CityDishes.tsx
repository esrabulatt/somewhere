import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ListRow, Section } from '@/shared/ui';

import type { City } from '@/data';

/** "What to eat": a few local dishes worth trying. */
export function CityDishes({ city }: { city: City }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const dishes = city.dishes ?? [];
  if (dishes.length === 0) {
    return null;
  }
  return (
    <Section title={t('city.sections.dishes')}>
      {dishes.map((dish) => (
        <ListRow
          key={dish.id}
          icon="restaurant-outline"
          title={tc(dish.nameKey)}
          subtitle={tc(dish.descriptionKey)}
          testID={`city-dish-${dish.id}`}
        />
      ))}
    </Section>
  );
}
