import { useEffect } from 'react';

import { Pressable, View } from 'react-native';

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useAppTheme, useThemedStyles } from '@/theme';

import { project } from '../engine';

import { makeStyles, PIN_TOUCH_SIZE } from './GlobeStage.styles';

import type { GlobeRegion } from '../engine';
import type { SharedValue } from 'react-native-reanimated';

/** A pin this far round the globe is hidden: it would sit right on the rim. */
const MIN_VISIBLE_DEPTH = 0.08;
const PULSE_SCALE = 2.2;

type GlobePinProps = {
  region: GlobeRegion;
  /** No trips there yet: a hollow, still pin. */
  isSoon: boolean;
  isSelected: boolean;
  accessibilityLabel: string;
  latitude: SharedValue<number>;
  longitude: SharedValue<number>;
  radius: number;
  centre: { x: number; y: number };
  onPress: () => void;
};

/** A glowing point on the globe that follows it as it turns and hides on the far side. */
export function GlobePin({
  region,
  isSoon,
  isSelected,
  accessibilityLabel,
  latitude,
  longitude,
  radius,
  centre,
  onPress,
}: GlobePinProps) {
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (isReducedMotion || isSoon) {
      pulse.set(0);
      return;
    }
    pulse.set(withRepeat(withTiming(1, { duration: motion.durationSlow * 3 }), -1, false));
  }, [isReducedMotion, isSoon, motion.durationSlow, pulse]);

  const position = useAnimatedStyle(() => {
    const point = project(
      region.latitude,
      region.longitude,
      { latitude: latitude.get(), longitude: longitude.get() },
      radius,
    );
    const isVisible = point.depth > MIN_VISIBLE_DEPTH;
    return {
      opacity: isVisible ? Math.min(1, point.depth * 3) : 0,
      transform: [
        { translateX: centre.x + point.x - PIN_TOUCH_SIZE / 2 },
        { translateY: centre.y + point.y - PIN_TOUCH_SIZE / 2 },
      ],
    };
  });

  const halo = useAnimatedStyle(() => ({
    opacity: 0.55 * (1 - pulse.get()),
    transform: [{ scale: 1 + (PULSE_SCALE - 1) * pulse.get() }],
  }));

  const isFacing = () =>
    project(
      region.latitude,
      region.longitude,
      { latitude: latitude.get(), longitude: longitude.get() },
      radius,
    ).depth > MIN_VISIBLE_DEPTH;

  return (
    <Animated.View style={[styles.pin, position]} pointerEvents="box-none">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ selected: isSelected }}
        onPress={() => {
          if (isFacing()) {
            onPress();
          }
        }}
        hitSlop={4}
        style={styles.pinTouch}
        testID={`globe-pin-${region.area}`}
      >
        {!isSoon && <Animated.View style={[styles.pinHalo, halo]} />}
        <View style={[styles.pinDot, isSoon && styles.pinSoon, isSelected && styles.pinSelected]} />
      </Pressable>
    </Animated.View>
  );
}
