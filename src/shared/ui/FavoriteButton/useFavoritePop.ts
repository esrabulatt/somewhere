import { useCallback } from 'react';

import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { useAppTheme } from '@/theme';

/** A short grow-and-settle on save; does nothing when "reduce motion" is on. */
export function useFavoritePop() {
  const { motion } = useAppTheme();
  const isReducedMotion = useReducedMotion();
  const scale = useSharedValue(1);

  const pop = useCallback(() => {
    if (isReducedMotion) {
      return;
    }
    scale.set(
      withSequence(
        withTiming(motion.favoritePopScale, { duration: motion.durationFast }),
        withSpring(1, motion.spring),
      ),
    );
  }, [isReducedMotion, motion, scale]);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return { animatedStyle, pop };
}
