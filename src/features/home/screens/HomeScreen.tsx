import { useRef, useState } from 'react';

import { ScrollView, useWindowDimensions, View } from 'react-native';

import { useIsFocused, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from 'react-native-reanimated';

import { GlobeHero } from '@/features/globe';
import { SurpriseCard, useShake } from '@/features/surprise';
import { SelectionFooter, useVibeSelection, VibeGrid } from '@/features/vibes';
import { MAX_SELECTED_VIBES, ROUTES } from '@/shared/constants';
import { Screen, Text } from '@/shared/ui';
import { NightTheme, useAppTheme, useThemedStyles } from '@/theme';

import { HomeTopBar } from '../components/HomeTopBar';

import { globeCardSize, makeStyles } from './HomeScreen.styles';

import type { ScrollViewInstance } from 'react-native';

/** The button for the next step waits until this share of the opening has scrolled away. */
const CTA_SCROLL_RATIO = 0.25;

function HomePage() {
  const { t } = useTranslation();
  const router = useRouter();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isReducedMotion = useReducedMotion();
  const isFocused = useIsFocused();
  const card = globeCardSize(theme, useWindowDimensions());
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [heroHeight, setHeroHeight] = useState(0);
  const [hasLeftHero, setHasLeftHero] = useState(false);
  const openSurprise = () => router.push(ROUTES.surprise);
  useShake(openSurprise, isFocused);
  const { selectedVibes, isLimitMessageVisible, handleToggle, handleClear } = useVibeSelection();

  return (
    <Screen edges={['top', 'left', 'right']}>
      {/* The other tabs follow the app theme; coming back here needs light icons again. */}
      {isFocused && <StatusBar style="light" />}
      <ScrollView
        ref={scrollRef}
        onScroll={({ nativeEvent }) =>
          setHasLeftHero(
            heroHeight > 0 && nativeEvent.contentOffset.y > heroHeight * CTA_SCROLL_RATIO,
          )
        }
        scrollEventThrottle={32}
        showsVerticalScrollIndicator={false}
        testID="home-scroll"
      >
        <View style={styles.page}>
          <View
            onLayout={({ nativeEvent }) => setHeroHeight(nativeEvent.layout.height)}
            testID="home-hero"
          >
            <HomeTopBar />
            <View style={styles.intro}>
              <Text variant="eyebrow" color="accent" isCentered>
                {t('home.eyebrow')}
              </Text>
              <Text variant="h1" isCentered>
                {t('home.title')}
              </Text>
              <Text variant="bodySmall" color="secondary" isCentered>
                {t('home.subtitle')}
              </Text>
            </View>
            <GlobeHero
              width={card.width}
              height={card.height}
              onScrollCue={() =>
                scrollRef.current?.scrollTo({ y: heroHeight, animated: !isReducedMotion })
              }
            />
          </View>
          <View style={styles.experiences}>
            <View style={styles.heading}>
              <Text variant="h2">{t('vibes.selection.title')}</Text>
              <Text variant="bodySmall" color="secondary">
                {t('vibes.selection.subtitle', { max: MAX_SELECTED_VIBES })}
              </Text>
            </View>
            <SurpriseCard onPress={openSurprise} />
            <VibeGrid selectedVibes={selectedVibes} onToggle={handleToggle} />
          </View>
        </View>
      </ScrollView>
      {hasLeftHero && (
        <SelectionFooter
          count={selectedVibes.length}
          isLimitMessageVisible={isLimitMessageVisible}
          onClear={handleClear}
          onContinue={() => router.push(ROUTES.trip)}
        />
      )}
    </Screen>
  );
}

/**
 * The home screen, step 1 of the search: the globe with an optional region first, then, on
 * scrolling, the experiences to pick from. Always dark, whatever the app theme.
 */
export function HomeScreen() {
  return (
    <NightTheme>
      <HomePage />
    </NightTheme>
  );
}
