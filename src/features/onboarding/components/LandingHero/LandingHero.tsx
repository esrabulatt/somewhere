import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LanguageSwitch } from '@/features/settings';
import { ImageScrim, KenBurnsImage, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';
import landingCover from '@assets/images/landing-cover.jpg';

import { makeStyles } from './LandingHero.styles';

import type { SharedValue } from 'react-native-reanimated';

export type LandingHeroProps = {
  /** Vertical scroll offset of the landing page. */
  offset: SharedValue<number>;
  /** Full screen height; the hero fills it. */
  height: number;
  onSkip: () => void;
  onScrollCue: () => void;
};

/**
 * Full-screen cover: the photo drifts at half speed under a scrim while the title fades out.
 * With "reduce motion" on, everything simply scrolls.
 */
export function LandingHero({ offset, height, onSkip, onScrollCue }: LandingHeroProps) {
  const { t } = useTranslation();
  const { colors, sizes, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();

  const photoStyle = useAnimatedStyle(() => {
    if (isReducedMotion) {
      return {};
    }
    const range = [-height, 0, height];
    return {
      transform: [
        {
          translateY: interpolate(offset.value, range, [
            -height / 2,
            0,
            height * motion.parallaxFactor,
          ]),
        },
        { scale: interpolate(offset.value, range, [2, 1, 1]) },
      ],
    };
  });
  const fadeOut = (ratio: number) => {
    'worklet';
    return isReducedMotion
      ? {}
      : { opacity: interpolate(offset.value, [0, height * ratio], [1, 0], Extrapolation.CLAMP) };
  };
  const titleStyle = useAnimatedStyle(() => fadeOut(motion.heroFadeRatio));
  const cueStyle = useAnimatedStyle(() => fadeOut(motion.cueFadeRatio));

  return (
    <View style={[styles.root, { height }]}>
      <Animated.View style={[styles.photo, photoStyle]}>
        <KenBurnsImage source={landingCover} />
      </Animated.View>
      <ImageScrim />
      <SafeAreaView style={styles.overlay}>
        <View style={styles.topBar}>
          <LanguageSwitch isOnImage />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('onboarding.actions.skip')}
            onPress={onSkip}
            style={styles.skip}
          >
            <Text variant="label" color="onImage">
              {t('onboarding.actions.skip')}
            </Text>
          </Pressable>
        </View>
        <Animated.View style={[styles.title, titleStyle]}>
          <Text variant="eyebrow" color="onImage" isCentered>
            {t('onboarding.hero.eyebrow')}
          </Text>
          <Text variant="hero" color="onImage" isCentered>
            {t('onboarding.hero.title')}
          </Text>
        </Animated.View>
        <Animated.View style={cueStyle}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('onboarding.actions.scrollCue')}
            accessibilityHint={t('onboarding.a11y.scrollCueHint')}
            onPress={onScrollCue}
            style={styles.cue}
            testID="onboarding-scroll-cue"
          >
            <Text variant="eyebrow" color="onImage">
              {t('onboarding.actions.scrollCue')}
            </Text>
            <Ionicons name="chevron-down" size={sizes.iconMd} color={colors.onImage} />
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}
