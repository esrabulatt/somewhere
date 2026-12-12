import { View } from 'react-native';

import { Image } from 'expo-image';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useReducedMotion,
  useScrollOffset,
} from 'react-native-reanimated';

import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './ParallaxScrollView.styles';

import type { ReactNode } from 'react';

export type CoverImage = { uri: string; blurhash?: string };

export type ParallaxScrollViewProps = {
  cover: CoverImage;
  children: ReactNode;
};

/**
 * A scroll view with a full-width cover photo that moves at half speed and stretches when
 * pulled down. Runs on the UI thread; with "reduce motion" on, the cover scrolls normally.
 */
export function ParallaxScrollView({ cover, children }: ParallaxScrollViewProps) {
  const { sizes, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const offset = useScrollOffset(scrollRef);
  const height = sizes.coverHeight;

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

  return (
    <Animated.ScrollView ref={scrollRef} scrollEventThrottle={16}>
      <Animated.View style={[styles.cover, coverStyle]}>
        <Image
          source={cover.uri}
          placeholder={cover.blurhash === undefined ? null : { blurhash: cover.blurhash }}
          contentFit="cover"
          transition={motion.durationBase}
          style={styles.image}
          accessible={false}
        />
      </Animated.View>
      <View style={styles.content}>{children}</View>
    </Animated.ScrollView>
  );
}
