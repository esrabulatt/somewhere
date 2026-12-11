import { useEffect } from 'react';

import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles, SKELETON_MIN_OPACITY } from './Skeleton.styles';

import type { RadiusToken } from '@/theme';
import type { DimensionValue } from 'react-native';

export type SkeletonProps = {
  width?: DimensionValue;
  height: DimensionValue;
  radius?: RadiusToken;
  testID?: string;
};

/** Decorative loading placeholder; hidden from screen readers (the screen announces loading). */
export function Skeleton({ width = '100%', height, radius = 'md', testID }: SkeletonProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (isReducedMotion) {
      return undefined;
    }
    opacity.value = withRepeat(
      withTiming(SKELETON_MIN_OPACITY, { duration: theme.motion.durationPulse }),
      -1,
      true,
    );
    return () => cancelAnimation(opacity);
  }, [isReducedMotion, opacity, theme.motion.durationPulse]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      testID={testID}
      style={[styles.base, { width, height, borderRadius: theme.radius[radius] }, animatedStyle]}
    />
  );
}
