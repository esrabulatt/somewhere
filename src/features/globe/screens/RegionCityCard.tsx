import { View } from 'react-native';

import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { Card, FavoriteButton, Text } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';
import { useFavoriteToggle } from '@/store';
import { useAppTheme, useThemedStyles } from '@/theme';

import { cityTripCost } from '../engine';

import { makeStyles } from './RegionScreen.styles';

import type { City } from '@/data';

/** A city of the region with its photo, its typical trip cost and how many routes it has. */
export function RegionCityCard({ city }: { city: City }) {
  const { t, i18n } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const [isSaved, toggleSaved] = useFavoriteToggle('city', city.id);
  const cost = cityTripCost(city);
  const days = city.recommendedDays?.min;
  // The heart sits beside the card, not inside it: a button cannot hold another button.
  return (
    <View>
      <Card
        isPadded={false}
        onPress={() => router.push(ROUTES.city(city.id))}
        accessibilityLabel={city.name}
        accessibilityHint={t('common.a11y.openDetailHint')}
        testID={`region-city-${city.id}`}
      >
        <Image
          source={city.coverImageUrl}
          placeholder={city.blurhash === undefined ? null : { blurhash: city.blurhash }}
          contentFit="cover"
          transition={theme.motion.durationBase}
          style={styles.image}
          accessible={false}
        />
        <View style={styles.body}>
          <Text variant="eyebrow" color="secondary">
            {`${city.region}, ${tc(countryContentKey(city.countryCode))}`}
          </Text>
          <Text variant="h3">{city.name}</Text>
          <Text variant="bodySmall">{tc(city.summaryKey)}</Text>
          {cost !== null && days !== undefined && (
            <Text variant="label" color="brand">
              {t('region.cost', { amount: formatMoney(cost, i18n.language), count: days })}
            </Text>
          )}
          <Text variant="caption" color="secondary">
            {t('region.routes', { count: city.routeIds.length })}
          </Text>
        </View>
      </Card>
      <View style={styles.save}>
        <FavoriteButton
          isSaved={isSaved}
          onToggle={toggleSaved}
          itemName={city.name}
          isFilled
          testID={`save-${city.id}`}
        />
      </View>
    </View>
  );
}
