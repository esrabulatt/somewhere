import { View } from 'react-native';

import { Image } from 'expo-image';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useReducedMotion,
  useScrollOffset,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme, useThemedStyles } from '@/theme';

import { CoverCaption } from '../CoverCaption';

import { makeStyles } from './ParallaxScrollView.styles';

import type { CoverCaptionProps } from '../CoverCaption';
import type { ReactNode } from 'react';
import type { SharedValue } from 'react-native-reanimated';

export type CoverImage = { uri: string; blurhash?: string };

export type ParallaxScrollViewProps = {
  cover: CoverImage;
  /** A title set on the photo; the cover grows taller to hold it. */
  caption?: CoverCaptionProps;
  /** The photo runs up behind the status bar (for a page with no bar above it). */
  isUnderStatusBar?: boolean;
  /** Drawn on top of the page, e.g. a bar that reacts to the scroll position. */
  renderOverlay?: (offset: SharedValue<number>, coverHeight: number) => ReactNode;
  children: ReactNode;
};

/**
 * A scroll view with a full-width cover photo that moves at half speed (so it seems to fold
 * away under the page) and stretches when pulled down; its caption fades as it goes. Runs on
 * the UI thread; with "reduce motion" on, the cover scrolls normally.
 */
export function ParallaxScrollView({
  cover,
  caption,
  isUnderStatusBar = false,
  renderOverlay,
  children,
}: ParallaxScrollViewProps) {
  const { sizes, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const offset = useScrollOffset(scrollRef);
  const insets = useSafeAreaInsets();
  const height =
    (caption === undefined ? sizes.coverHeight : sizes.coverHeightCaptioned) +
    (isUnderStatusBar ? insets.top : 0);

  const coverStyle = useAnimatedStyle(() => {
    if (isReducedMotion) {
      return {};
    }
    return {
      transform: [
        {
          translateY: interpolate(
            offset.value,
            [-height, 0, height],
            [-height / 2, 0, height * motion.parallaxFactor],
          ),
        },
        { scale: interpolate(offset.value, [-height, 0, height], [2, 1, 1]) },
      ],
    };
  });

  const captionStyle = useAnimatedStyle(() =>
    isReducedMotion
      ? {}
      : { opacity: interpolate(offset.value, [0, height / 2], [1, 0], Extrapolation.CLAMP) },
  );

  return (
    <View style={styles.root}>
      <Animated.ScrollView ref={scrollRef} scrollEventThrottle={16}>
        <Animated.View style={[styles.cover, { height }, coverStyle]}>
          <Image
            source={cover.uri}
            placeholder={cover.blurhash === undefined ? null : { blurhash: cover.blurhash }}
            contentFit="cover"
            transition={motion.durationBase}
            style={styles.image}
            accessible={false}
          />
          {caption === undefined ? null : (
            <Animated.View style={[styles.caption, captionStyle]}>
              <CoverCaption {...caption} />
            </Animated.View>
          )}
        </Animated.View>
        <View style={styles.content}>{children}</View>
      </Animated.ScrollView>
      {renderOverlay?.(offset, height)}
    </View>
  );
}
