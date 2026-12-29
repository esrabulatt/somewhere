import { useEffect } from 'react';

import { Pressable, View } from 'react-native';

import { Image } from 'expo-image';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/shared/ui';
import { haptics } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { PLANETS } from './planets';

import { makeStyles } from './RegionPicker.styles';

import type { PlanetName } from './planets';

/** Where the moon comes to rest on its orbit, in degrees clockwise from the top. */
const MOON_REST = 45;

/** The chosen planet's orbit: a moon flies once around it and comes to rest. */
function Orbit() {
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const angle = useSharedValue(isReducedMotion ? MOON_REST : MOON_REST - 360);

  useEffect(() => {
    if (!isReducedMotion) {
      angle.set(
        withTiming(MOON_REST, {
          duration: motion.durationOrbit,
          easing: Easing.out(Easing.cubic),
        }),
      );
    }
  }, [angle, isReducedMotion, motion.durationOrbit]);

  const turn = useAnimatedStyle(() => ({ transform: [{ rotate: `${angle.get()}deg` }] }));

  return (
    <Animated.View style={[styles.orbit, turn]}>
      <View style={styles.moon} />
    </Animated.View>
  );
}

type PlanetButtonProps = {
  planet: PlanetName;
  label: string;
  /** The line under the name: how many cities, or that they are on their way. */
  caption: string | null;
  isSelected: boolean;
  /** No cities there yet: the planet stays in the dark. */
  isSoon?: boolean;
  accessibilityLabel: string;
  onPress: () => void;
  /** Where the button starts in its row. */
  onPlace?: (x: number) => void;
  testID: string;
};

/** A region as a small planet, turned to show it. */
export function PlanetButton({
  planet,
  label,
  caption,
  isSelected,
  isSoon = false,
  accessibilityLabel,
  onPress,
  onPlace,
  testID,
}: PlanetButtonProps) {
  const styles = useThemedStyles(makeStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: isSelected }}
      onPress={() => {
        haptics.light();
        onPress();
      }}
      onLayout={({ nativeEvent }) => onPlace?.(nativeEvent.layout.x)}
      style={({ pressed }) => [styles.planetButton, pressed && styles.pressed]}
      testID={testID}
    >
      <View style={styles.planetFrame}>
        <Image
          source={PLANETS[planet]}
          style={[styles.planet, isSoon && !isSelected && styles.planetSoon]}
          accessible={false}
        />
        {isSelected && <Orbit />}
      </View>
      <View style={styles.planetText}>
        <Text
          variant="label"
          color={isSelected ? 'accent' : isSoon ? 'muted' : 'primary'}
          numberOfLines={1}
          isCentered
        >
          {label}
        </Text>
        {caption !== null && (
          <Text variant="caption" color="muted" numberOfLines={1} isCentered>
            {caption}
          </Text>
        )}
      </View>
    </Pressable>
  );
}
