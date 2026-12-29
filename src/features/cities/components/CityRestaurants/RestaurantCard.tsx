import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { Text } from '@/shared/ui';
import { searchInMaps } from '@/shared/utils';
import { getVibeColor, useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityRestaurants.styles';

import type { Restaurant, RestaurantKind } from '@/data';
import type { IconName } from '@/shared/types';

const KIND_LOOK: Record<RestaurantKind, { icon: IconName; vibe: string }> = {
  restaurant: { icon: 'restaurant', vibe: 'food' },
  cafe: { icon: 'cafe', vibe: 'culture' },
  bakery: { icon: 'ice-cream', vibe: 'romantic' },
  bar: { icon: 'wine', vibe: 'nightlife' },
};

/** One well-known place: what it is known for; a press looks it up in the maps app. */
export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const { colors, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { icon, vibe } = KIND_LOOK[restaurant.kind];
  const knownFor = tc(restaurant.descriptionKey);
  const place = `${t(`city.restaurants.kinds.${restaurant.kind}`)} · ${tc(restaurant.areaKey)}`;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[restaurant.name, place, knownFor].join(', ')}
      accessibilityHint={t('city.restaurants.openMapHint')}
      onPress={() => void searchInMaps(restaurant.mapQuery)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      testID={`city-restaurant-${restaurant.id}`}
    >
      <LinearGradient colors={getVibeColor(vibe).gradient} style={styles.emblem}>
        <Ionicons name={icon} size={sizes.iconLg} color={colors.onImage} />
      </LinearGradient>
      <View style={styles.text}>
        <Text variant="h3">{restaurant.name}</Text>
        <Text variant="caption" color="muted">
          {place}
        </Text>
        <Text variant="bodySmall" color="secondary">
          {knownFor}
        </Text>
      </View>
      <Ionicons name="navigate-circle-outline" size={sizes.iconLg} color={colors.primary} />
    </Pressable>
  );
}
