import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Section, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { RestaurantCard } from './RestaurantCard';

import { makeStyles } from './CityRestaurants.styles';

import type { City } from '@/data';

/** The city's well-known places to eat and drink. */
export function CityRestaurants({ city }: { city: City }) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const restaurants = city.restaurants ?? [];
  if (restaurants.length === 0) {
    return null;
  }
  return (
    <Section title={t('city.sections.restaurants')}>
      <View style={styles.list}>
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </View>
      <Text variant="caption" color="muted">
        {t('city.restaurants.note')}
      </Text>
    </Section>
  );
}
