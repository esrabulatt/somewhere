import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

import { useContentTranslation } from '@/lib';
import { Text } from '@/shared/ui';
import { getVibeColor, useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityDishes.styles';

import type { Dish, DishKind } from '@/data';
import type { IconName } from '@/shared/types';

const KIND_LOOK: Record<DishKind, { icon: IconName; vibe: string }> = {
  food: { icon: 'restaurant-outline', vibe: 'food' },
  drink: { icon: 'wine-outline', vibe: 'sea' },
};

/** Stands in when there is no photo, or while the photo cannot load. */
function Backdrop({ kind }: { kind: DishKind }) {
  const { colors, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { icon, vibe } = KIND_LOOK[kind];
  return (
    <LinearGradient colors={getVibeColor(vibe).gradient} style={styles.backdrop}>
      <Ionicons name={icon} size={sizes.iconXl} color={colors.onImage} />
    </LinearGradient>
  );
}

/** One local food or drink as a photo card: its picture, name and what it is. */
export function DishCard({ dish }: { dish: Dish }) {
  const tc = useContentTranslation();
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const name = tc(dish.nameKey);
  const description = tc(dish.descriptionKey);
  return (
    <View
      accessible
      accessibilityLabel={`${name}, ${description}`}
      style={styles.card}
      testID={`city-dish-${dish.id}`}
    >
      <View style={styles.picture}>
        <Backdrop kind={dish.kind} />
        {dish.imageUrl !== undefined && (
          <Image
            source={{ uri: dish.imageUrl }}
            contentFit="cover"
            transition={motion.durationBase}
            style={styles.photo}
            accessible={false}
          />
        )}
      </View>
      <View style={styles.text}>
        <Text variant="h3">{name}</Text>
        <Text variant="bodySmall" color="secondary">
          {description}
        </Text>
      </View>
    </View>
  );
}
