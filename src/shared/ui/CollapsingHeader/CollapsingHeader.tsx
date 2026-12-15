import { useState } from 'react';

import { View } from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedReaction,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { useAppTheme, useThemedStyles } from '@/theme';

import { IconButton } from '../IconButton';
import { Text } from '../Text';

import { makeStyles } from './CollapsingHeader.styles';

import type { ReactNode } from 'react';
import type { SharedValue } from 'react-native-reanimated';

export type CollapsingHeaderProps = {
  /** Scroll position of the page under the bar. */
  offset: SharedValue<number>;
  /** Height of the cover photo; the bar turns solid as its bottom edge passes under it. */
  coverHeight: number;
  /** Shown in the bar once the photo (and its caption) has scrolled away. */
  title?: string;
  onBackPress: () => void;
  right?: ReactNode;
};

/** Scroll distance over which the bar's background and title fade in. */
const FADE_DISTANCE = 64;
/** The title rises this far into place as it appears. */
const TITLE_RISE = 8;

/**
 * Bar that stays on top of a cover photo: back and action buttons in round chips, a clear
 * background while the photo shows, then a solid bar with the title as the photo scrolls
 * away. The status bar text follows (light on the photo, themed on the bar).
 */
export function CollapsingHeader({
  offset,
  coverHeight,
  title,
  onBackPress,
  right,
}: CollapsingHeaderProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const solidAt = Math.max(coverHeight - insets.top - theme.sizes.headerHeight, 0);
  const range = [solidAt - FADE_DISTANCE, solidAt];
  const [isSolid, setSolid] = useState(false);

  useAnimatedReaction(
    () => offset.value >= solidAt - FADE_DISTANCE / 2,
    (solid, previous) => {
      if (solid !== previous) {
        scheduleOnRN(setSolid, solid);
      }
    },
  );
  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: interpolate(offset.value, range, [0, 1], Extrapolation.CLAMP),
  }));
  const titleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(offset.value, range, [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: interpolate(offset.value, range, [TITLE_RISE, 0], Extrapolation.CLAMP) },
    ],
  }));

  return (
    <SafeAreaView edges={['top']} style={styles.root} pointerEvents="box-none">
      <StatusBar style={isSolid && theme.scheme === 'light' ? 'dark' : 'light'} />
      <Animated.View style={[styles.background, backgroundStyle]} pointerEvents="none" />
      <View style={styles.row} pointerEvents="box-none">
        <View style={styles.chip}>
          <IconButton
            icon="chevron-back"
            accessibilityLabel={t('common.actions.back')}
            accessibilityHint={t('common.a11y.backHint')}
            onPress={onBackPress}
          />
        </View>
        <Animated.View
          style={[styles.titleWrap, titleStyle]}
          pointerEvents="none"
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
        >
          {title === undefined ? null : (
            <Text variant="h3" numberOfLines={1} testID="collapsing-header-title">
              {title}
            </Text>
          )}
        </Animated.View>
        {right === undefined ? (
          <View style={styles.spacer} />
        ) : (
          <View style={styles.chip}>{right}</View>
        )}
      </View>
    </SafeAreaView>
  );
}
