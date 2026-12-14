import { useEffect } from 'react';

import { Image } from 'expo-image';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useAppTheme } from '@/theme';

import { styles } from './KenBurnsImage.styles';

import type { ImageProps } from 'expo-image';

export type KenBurnsImageProps = {
  source: NonNullable<ImageProps['source']>;
  testID?: string;
};

/**
 * A decorative photo that fills its parent and slowly zooms and drifts back and forth,
 * like a still in a film. Stays still with "reduce motion" on.
 */
export function KenBurnsImage({ source, testID }: KenBurnsImageProps) {
  const { motion } = useAppTheme();
  const isReducedMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (isReducedMotion) {
      return undefined;
    }
    progress.value = withRepeat(
      withTiming(1, { duration: motion.kenBurnsDuration, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
    return () => cancelAnimation(progress);
  }, [isReducedMotion, progress, motion.kenBurnsDuration]);

  const driftStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: interpolate(progress.value, [0, 1], [1, motion.kenBurnsScale]) },
      { translateX: interpolate(progress.value, [0, 1], [0, motion.kenBurnsDrift]) },
    ],
  }));

  return (
    <Animated.View
      style={[styles.fill, driftStyle]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      {...(testID !== undefined && { testID })}
    >
      <Image source={source} contentFit="cover" style={styles.fill} accessible={false} />
    </Animated.View>
  );
}
