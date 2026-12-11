import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './OnboardingSlide.styles';

import type { IconName } from '@/shared/types';

export type OnboardingSlideId = 'feel' | 'match' | 'journey';

export type OnboardingSlideConfig = {
  id: OnboardingSlideId;
  icon: IconName;
};

export type OnboardingSlideProps = {
  slide: OnboardingSlideConfig;
  width: number;
};

export function OnboardingSlide({ slide, width }: OnboardingSlideProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={[styles.root, { width }]}>
      <View style={styles.iconWrap} importantForAccessibility="no-hide-descendants">
        <Ionicons name={slide.icon} size={theme.sizes.iconXl * 2} color={theme.colors.primary} />
      </View>
      <Text variant="display" isCentered accessibilityRole="header">
        {t(`onboarding.slides.${slide.id}.title`)}
      </Text>
      <Text variant="body" color="secondary" isCentered>
        {t(`onboarding.slides.${slide.id}.body`)}
      </Text>
    </View>
  );
}
