import { useCallback, useMemo, useState } from 'react';

import { useWindowDimensions } from 'react-native';

import { useTranslation } from 'react-i18next';
import Animated, {
  useAnimatedReaction,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Text } from '@/shared/ui';
import { useAppTheme } from '@/theme';

import { CityResultCard } from '../CityResultCard';
import { CarouselItem } from './CarouselItem';
import { activeIndexAt, carouselLayout, makeCarouselStyles } from './carouselLayout';

import type { RecommendationResult } from '@/features/recommendations';
import type { ListRenderItem, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const keyExtractor = (result: RecommendationResult) => result.city.id;
const NO_COPY: ResultCopy = { reasons: [], matches: [] };

/** Translated lines for one card. */
export type ResultCopy = { reasons: readonly string[]; matches: readonly string[] };

export type ResultCarouselProps = {
  results: readonly RecommendationResult[];
  /** Per city id; the same objects on every render, so the memoised cards stay put. */
  copyByCity: ReadonlyMap<string, ResultCopy>;
  onOpenCity: (cityId: string) => void;
};

/**
 * Recommended cities as a horizontal showcase: wide cards that snap to the centre, the
 * centred one shown full size, with "2 / 8" underneath.
 */
export function ResultCarousel({ results, copyByCity, onOpenCity }: ResultCarouselProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const { width } = useWindowDimensions();
  const layout = useMemo(() => carouselLayout(theme, width), [theme, width]);
  const styles = useMemo(() => makeCarouselStyles(theme, width, layout), [theme, width, layout]);
  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.set(event.contentOffset.x);
  });
  // Follows the scroll on every platform (the web sends no momentum events).
  useAnimatedReaction(
    () => activeIndexAt(scrollX.get(), layout.interval, results.length),
    (index, previous) => {
      if (index !== previous) {
        scheduleOnRN(setActiveIndex, index);
      }
    },
  );
  const onSettle = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) =>
      setActiveIndex(
        activeIndexAt(event.nativeEvent.contentOffset.x, layout.interval, results.length),
      ),
    [layout.interval, results.length],
  );

  const renderResult = useCallback<ListRenderItem<RecommendationResult>>(
    ({ item, index }) => (
      <CarouselItem index={index} interval={layout.interval} scrollX={scrollX} style={styles.item}>
        <CityResultCard
          result={item}
          {...(copyByCity.get(item.city.id) ?? NO_COPY)}
          onPress={onOpenCity}
        />
      </CarouselItem>
    ),
    [layout.interval, scrollX, styles.item, copyByCity, onOpenCity],
  );

  return (
    <>
      <Animated.FlatList
        data={results}
        keyExtractor={keyExtractor}
        renderItem={renderResult}
        horizontal
        snapToInterval={layout.interval}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onSettle}
        contentContainerStyle={styles.list}
        testID="results-carousel"
      />
      <Text
        variant="label"
        color="secondary"
        style={styles.position}
        accessibilityLiveRegion="polite"
        testID="results-position"
      >
        {t('results.position', { current: activeIndex + 1, total: results.length })}
      </Text>
    </>
  );
}
