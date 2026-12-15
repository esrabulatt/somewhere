import { useTranslation } from 'react-i18next';

import { estimateTripCost, tripDays } from '@/features/recommendations';
import { ListRow, Section } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';

import type { City } from '@/data';

export function CityFacts({ city }: { city: City }) {
  const { t, i18n } = useTranslation();
  const seasons = city.bestSeasons.map((season) => t(`travel.season.${season}`)).join(', ');
  const days = city.recommendedDays;
  // Priced for the shortest recommended stay; the results screen uses the planned length.
  const costDays = tripDays(city, {});
  const cost = estimateTripCost(city, costDays);
  return (
    <Section title={t('city.sections.facts')}>
      <ListRow icon="sunny-outline" title={t('city.facts.seasons')} subtitle={seasons} />
      <ListRow
        icon="calendar-outline"
        title={t('city.facts.days')}
        subtitle={
          days === undefined
            ? t('city.unknown')
            : t('city.facts.dayRange', { min: days.min, max: days.max })
        }
      />
      <ListRow
        icon="wallet-outline"
        title={t('city.facts.tripCost')}
        subtitle={
          cost === null
            ? t('city.unknown')
            : t('city.facts.tripCostValue', {
                amount: formatMoney(cost, i18n.language),
                days: costDays,
              })
        }
      />
    </Section>
  );
}
