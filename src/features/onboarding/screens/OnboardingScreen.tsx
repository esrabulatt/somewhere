import { useCallback } from 'react';

import { FlatList, useWindowDimensions, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Button, Screen } from '@/shared/ui';
import { useSettingsStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { OnboardingSlide } from '../components/OnboardingSlide';
import { PageDots } from '../components/PageDots';
import { ONBOARDING_SLIDES } from '../slides';
import { useOnboardingPager } from './useOnboardingPager';

import { makeStyles } from './OnboardingScreen.styles';

import type { OnboardingSlideConfig } from '../components/OnboardingSlide';
import type { ListRenderItem } from 'react-native';

const keyExtractor = (slide: OnboardingSlideConfig) => slide.id;

/** Three intro pages, shown once. Finishing (or skipping) unlocks the rest of the app. */
export function OnboardingScreen() {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const { width } = useWindowDimensions();
  const completeOnboarding = useSettingsStore((state) => state.completeOnboarding);
  const { listRef, index, isLast, handleScrollEnd, goNext } =
    useOnboardingPager<OnboardingSlideConfig>(ONBOARDING_SLIDES.length, width);

  const renderSlide = useCallback<ListRenderItem<OnboardingSlideConfig>>(
    ({ item }) => <OnboardingSlide slide={item} width={width} />,
    [width],
  );
  const getItemLayout = useCallback(
    (_: unknown, itemIndex: number) => ({
      length: width,
      offset: width * itemIndex,
      index: itemIndex,
    }),
    [width],
  );

  return (
    <Screen>
      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={keyExtractor}
        renderItem={renderSlide}
        getItemLayout={getItemLayout}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        style={styles.list}
      />
      <View style={styles.footer}>
        <PageDots count={ONBOARDING_SLIDES.length} activeIndex={index} />
        <View style={styles.actions}>
          {isLast ? (
            <View />
          ) : (
            <Button
              variant="ghost"
              label={t('onboarding.actions.skip')}
              onPress={completeOnboarding}
            />
          )}
          <Button
            label={isLast ? t('onboarding.actions.start') : t('onboarding.actions.next')}
            icon="arrow-forward"
            onPress={isLast ? completeOnboarding : goNext}
            testID="onboarding-primary"
          />
        </View>
      </View>
    </Screen>
  );
}
