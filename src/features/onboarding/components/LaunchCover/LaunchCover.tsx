import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, { SlideInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, ImageScrim, KenBurnsImage, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';
import landingCover from '@assets/images/landing-cover.jpg';

import { useCoverSwipe } from './useCoverSwipe';

import { makeStyles } from './LaunchCover.styles';

export type LaunchCoverProps = {
  /** Pulled back down from Discover: slides in from the top instead of being there at once. */
  isReturning?: boolean;
  onDismiss: () => void;
};

/**
 * Full-screen moving cover shown over the app at launch. Swiping it up (or the start button)
 * slides it off the top like a page scrolling away, revealing Discover underneath.
 */
export function LaunchCover({ isReturning = false, onDismiss }: LaunchCoverProps) {
  const { t } = useTranslation();
  const { colors, motion, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { gesture, coverStyle, slideAway } = useCoverSwipe(onDismiss);
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        {...(isReturning && { entering: SlideInUp.duration(motion.durationSlow) })}
        style={[styles.root, coverStyle]}
        accessibilityViewIsModal
        testID="launch-cover"
      >
        <StatusBar style="light" />
        <KenBurnsImage source={landingCover} />
        <ImageScrim />
        <SafeAreaView style={styles.content}>
          <View style={styles.title}>
            <Text variant="eyebrow" color="onImage" isCentered>
              {t('onboarding.hero.eyebrow')}
            </Text>
            <Text variant="hero" color="onImage" isCentered>
              {t('onboarding.hero.title')}
            </Text>
          </View>
          <View style={styles.cue} importantForAccessibility="no-hide-descendants">
            <Ionicons name="chevron-up" size={sizes.iconMd} color={colors.onImage} />
            <Text variant="caption" color="onImage" accessibilityElementsHidden>
              {t('onboarding.launch.swipeHint')}
            </Text>
          </View>
          <Button
            label={t('onboarding.launch.start')}
            icon="arrow-forward"
            onPress={slideAway}
            isFullWidth
            testID="launch-cover-start"
          />
        </SafeAreaView>
      </Animated.View>
    </GestureDetector>
  );
}
