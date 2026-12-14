import { View } from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import Animated, { FadeOut } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, ImageScrim, KenBurnsImage, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';
import landingCover from '@assets/images/landing-cover.jpg';

import { makeStyles } from './LaunchCover.styles';

export type LaunchCoverProps = { onDismiss: () => void };

/**
 * Full-screen moving cover shown over the app at launch. It fades away when dismissed
 * (layout animations follow the system "reduce motion" setting).
 */
export function LaunchCover({ onDismiss }: LaunchCoverProps) {
  const { t } = useTranslation();
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <Animated.View
      exiting={FadeOut.duration(motion.durationSlow)}
      style={styles.root}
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
        <Button
          label={t('onboarding.launch.start')}
          icon="arrow-forward"
          onPress={onDismiss}
          isFullWidth
          testID="launch-cover-start"
        />
      </SafeAreaView>
    </Animated.View>
  );
}
