import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ListRow, Section, Text } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';

import type { City } from '@/data';

/** "Where to stay": the best areas, what they are like and a typical nightly price. */
export function CityStays({ city }: { city: City }) {
  const { t, i18n } = useTranslation();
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
          detail={t('city.nightlyPrice', {
            amount: formatMoney(stay.nightlyPrice.amount, i18n.language),
          })}
          testID={`city-stay-${stay.id}`}
        />
      ))}
      <Text variant="caption" color="muted">
        {t('city.staysNote')}
      </Text>
    </Section>
  );
}
