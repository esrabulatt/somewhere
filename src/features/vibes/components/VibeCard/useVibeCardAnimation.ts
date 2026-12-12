import { useCallback, useEffect } from 'react';

import {
  interpolateColor,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { useAppTheme } from '@/theme';

/**
 * Selected cards grow slightly and fade into the vibe colour; a refused pick shakes.
 * With "reduce motion" on, the colour changes instantly and nothing moves.
 */
export function useVibeCardAnimation(isSelected: boolean, tint: string) {
  const { colors, motion } = useAppTheme();
  const isReducedMotion = useReducedMotion();
  const selection = useSharedValue(isSelected ? 1 : 0);
  const shakeX = useSharedValue(0);

  useEffect(() => {
    const target = isSelected ? 1 : 0;
    selection.set(isReducedMotion ? target : withSpring(target, motion.spring));
  }, [isSelected, isReducedMotion, motion.spring, selection]);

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

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(selection.value, [0, 1], [colors.surface, tint]),
    borderColor: interpolateColor(selection.value, [0, 1], [colors.border, tint]),
    transform: [
      { scale: 1 + (motion.selectedScale - 1) * selection.value },
      { translateX: shakeX.value },
    ],
  }));

  return { animatedStyle, shake };
}
