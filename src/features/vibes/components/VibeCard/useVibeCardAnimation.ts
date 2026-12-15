import { useCallback, useEffect } from 'react';

import {
  interpolateColor,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useAppTheme } from '@/theme';

/**
 * A selected card's outline fades in; a refused pick shakes the card. Nothing grows, so a
 * card never leaves its column. With "reduce motion" on, the outline appears instantly and
 * nothing moves.
 */
export function useVibeCardAnimation(isSelected: boolean) {
  const { colors, motion } = useAppTheme();
  const isReducedMotion = useReducedMotion();
  const selection = useSharedValue(isSelected ? 1 : 0);
  const shakeX = useSharedValue(0);

  useEffect(() => {
    const target = isSelected ? 1 : 0;
    selection.set(isReducedMotion ? target : withTiming(target, { duration: motion.durationFast }));
  }, [isSelected, isReducedMotion, motion.durationFast, selection]);

  const shake = useCallback(() => {
    if (isReducedMotion) {
      return;
    }
    const step = { duration: motion.shakeStepDuration };
    shakeX.set(
      withSequence(
        withTiming(-motion.shakeDistance, step),
        withRepeat(withTiming(motion.shakeDistance, step), motion.shakeRepeats, true),
        withTiming(0, step),
      ),
    );
  }, [isReducedMotion, motion, shakeX]);

  const cardStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shakeX.value }] }));
  const ringStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(selection.value, [0, 1], [colors.transparent, colors.accent]),
  }));

  return { cardStyle, ringStyle, shake };
}
