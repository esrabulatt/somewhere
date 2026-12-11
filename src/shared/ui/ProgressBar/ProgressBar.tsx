import { useEffect } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { clamp } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './ProgressBar.styles';

export type ProgressBarProps = {
  /** 0–100; values outside the range are clamped. */
  value: number;
  /** Fill colour; defaults to the brand colour. */
  color?: string;
  /** Spoken name, e.g. "Sea: 92 percent". Defaults to the percentage alone. */
  accessibilityLabel?: string;
  isAnimated?: boolean;
  testID?: string;
};

const MIN = 0;
const MAX = 100;

export function ProgressBar({
  value,
  color,
  accessibilityLabel,
  isAnimated = true,
  testID,
}: ProgressBarProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const percent = Math.round(clamp(MIN, MAX, value));
  const shouldAnimate = isAnimated && !isReducedMotion;
  const progress = useSharedValue(shouldAnimate ? MIN : percent);

  useEffect(() => {
    progress.value = shouldAnimate
      ? withTiming(percent, { duration: theme.motion.durationSlow })
      : percent;
  }, [percent, progress, shouldAnimate, theme.motion.durationSlow]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${progress.value}%` }));

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel ?? t('common.a11y.progress', { value: percent })}
      accessibilityValue={{ min: MIN, max: MAX, now: percent }}
      style={styles.track}
      testID={testID}
    >
      <Animated.View
        style={[styles.fill, color !== undefined && { backgroundColor: color }, fillStyle]}
      />
    </View>
  );
}
