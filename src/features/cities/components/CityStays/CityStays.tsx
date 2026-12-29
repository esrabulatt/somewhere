import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ListRow, Section } from '@/shared/ui';

import type { City } from '@/data';

/** "Where to stay": the best areas and what they are like. */
export function CityStays({ city }: { city: City }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const stays = city.stays ?? [];
  if (stays.length === 0) {
    return null;
  }
  return (
    <Section title={t('city.sections.stays')}>
      {stays.map((stay) => (
        <ListRow
          key={stay.id}
          icon="bed-outline"
          title={tc(stay.nameKey)}
          subtitle={tc(stay.conceptKey)}
          testID={`city-stay-${stay.id}`}
        />
      ))}
    </Section>
  );
}
