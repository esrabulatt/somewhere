import { useState } from 'react';

import { useWindowDimensions, View } from 'react-native';

import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
} from 'react-native-reanimated';

import { Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './RevealSection.styles';

import type { ReactNode } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

export type RevealSectionProps = {
  /** Vertical scroll offset of the page this section sits in (as a direct child). */
  offset: SharedValue<number>;
  title: string;
  body: string;
  /** Small spaced label above the title, such as "01". Hidden from screen readers. */
  marker?: string;
  children?: ReactNode;
  testID?: string;
};

/**
 * A centred editorial block that fades and slides up as it scrolls into view.
 * With "reduce motion" on (or before it has been measured) it is simply shown.
 */
export function RevealSection({
  offset,
  title,
  body,
  marker,
  children,
  testID,
}: RevealSectionProps) {
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { height } = useWindowDimensions();
  const isReducedMotion = useReducedMotion();
  const [top, setTop] = useState<number | null>(null);

  const handleLayout = (event: LayoutChangeEvent) => {
    setTop(event.nativeEvent.layout.y);
  };

  const revealStyle = useAnimatedStyle(() => {
    if (isReducedMotion || top === null) {
      return {};
    }
    const progress = interpolate(
      offset.value,
      [top - height * motion.revealStartRatio, top - height * motion.revealEndRatio],
      [0, 1],
      Extrapolation.CLAMP,
    );
    return {
      opacity: progress,
      transform: [{ translateY: (1 - progress) * motion.revealDistance }],
    };
  });

  return (
    <View onLayout={handleLayout} style={styles.root} testID={testID}>
      <Animated.View
        style={[styles.content, revealStyle]}
        {...(testID !== undefined && { testID: `${testID}-content` })}
      >
        {marker === undefined ? null : (
          <View
            style={styles.marker}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <Text variant="eyebrow" color="brand">
              {marker}
            </Text>
            <View style={styles.rule} />
          </View>
        )}
        <Text variant="display" isCentered accessibilityRole="header">
          {title}
        </Text>
        <Text variant="body" color="secondary" isCentered>
          {body}
        </Text>
        {children}
      </Animated.View>
    </View>
  );
}
