import { useWindowDimensions, View } from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import Animated, {
  useAnimatedRef,
  useReducedMotion,
  useScrollOffset,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/shared/ui';
import { useSettingsStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { LandingHero } from '../components/LandingHero';
import { RevealSection } from '../components/RevealSection';
import { LANDING_SECTIONS } from '../sections';

import { makeStyles } from './OnboardingScreen.styles';

const BOTTOM_EDGE = ['bottom'] as const;

const toMarker = (index: number) => String(index + 1).padStart(2, '0');

/**
 * First-launch landing: a full-screen cover, then the intro messages one by one as the
 * page scrolls, then the call to start. Starting (or skipping) unlocks the rest of the app.
 */
export function OnboardingScreen() {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const { height } = useWindowDimensions();
  const isReducedMotion = useReducedMotion();
  const completeOnboarding = useSettingsStore((state) => state.completeOnboarding);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const offset = useScrollOffset(scrollRef);

  const scrollPastHero = () => {
    scrollRef.current?.scrollTo({ y: height, animated: !isReducedMotion });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <Animated.ScrollView
        ref={scrollRef}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        testID="onboarding-scroll"
      >
        <LandingHero
          offset={offset}
          height={height}
          onSkip={completeOnboarding}
          onScrollCue={scrollPastHero}
        />
        {LANDING_SECTIONS.map((id, index) => (
          <RevealSection
            key={id}
            offset={offset}
            marker={toMarker(index)}
            testID={`landing-section-${id}`}
            title={t(`onboarding.sections.${id}.title`)}
            body={t(`onboarding.sections.${id}.body`)}
          />
        ))}
        <RevealSection
          offset={offset}
          title={t('onboarding.closing.title')}
          body={t('onboarding.closing.body')}
          testID="landing-section-closing"
        >
          <View style={styles.cta}>
            <Button
              label={t('onboarding.actions.start')}
              icon="arrow-forward"
              onPress={completeOnboarding}
              isFullWidth
              testID="onboarding-primary"
            />
          </View>
        </RevealSection>
        <SafeAreaView edges={BOTTOM_EDGE} />
      </Animated.ScrollView>
    </View>
  );
}
