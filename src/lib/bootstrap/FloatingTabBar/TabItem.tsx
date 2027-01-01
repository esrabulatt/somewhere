import { useEffect } from 'react';

import { Pressable } from 'react-native';

import Animated, {
  FadeIn,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './FloatingTabBar.styles';

import type { ReactNode } from 'react';

/** How much wider than the others the open tab is, to fit its name next to the icon. */
const ACTIVE_GROW = 2.7;
/** Large text would push the name out of the pill; the icon and the spoken name remain. */
const MAX_LABEL_SCALE = 1.1;

export type TabItemProps = {
  label: string;
  isFocused: boolean;
  renderIcon: (color: string) => ReactNode;
  onPress: () => void;
  onLongPress: () => void;
  testID?: string;
};

/** One tab: an icon that widens into a coloured pill with its name when it is open. */
export function TabItem({
  label,
  isFocused,
  renderIcon,
  onPress,
  onLongPress,
  testID,
}: TabItemProps) {
  const { colors, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const progress = useSharedValue(isFocused ? 1 : 0);

  useEffect(() => {
    progress.set(withTiming(isFocused ? 1 : 0, { duration: motion.durationBase }));
  }, [isFocused, motion.durationBase, progress]);

  const itemStyle = useAnimatedStyle(() => ({
    flexGrow: interpolate(progress.get(), [0, 1], [1, ACTIVE_GROW]),
  }));
  const highlightStyle = useAnimatedStyle(() => ({
    opacity: progress.get(),
    transform: [{ scale: interpolate(progress.get(), [0, 1], [motion.heroFadeRatio, 1]) }],
  }));

  return (
    <Animated.View style={[styles.item, itemStyle]}>
      <Pressable
        accessibilityRole="tab"
        accessibilityLabel={label}
        accessibilityState={{ selected: isFocused }}
        onPress={onPress}
        onLongPress={onLongPress}
        style={styles.button}
        {...(testID !== undefined && { testID })}
      >
        <Animated.View style={[styles.highlight, highlightStyle]} />
        {renderIcon(isFocused ? colors.onPrimary : colors.textMuted)}
        {isFocused && (
          <Animated.View entering={FadeIn.duration(motion.durationBase)} style={styles.label}>
            <Text
              variant="caption"
              numberOfLines={1}
              maxFontSizeMultiplier={MAX_LABEL_SCALE}
              style={styles.label}
            >
              {label}
            </Text>
          </Animated.View>
        )}
      </Pressable>
    </Animated.View>
  );
}
