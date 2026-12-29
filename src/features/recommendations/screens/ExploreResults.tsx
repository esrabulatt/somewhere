import { useCallback, useMemo } from 'react';

import { ScrollView, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useVibes } from '@/features/vibes';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { Button, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { ResultCarousel } from '../components/ResultCarousel';
import { useExplanationText } from '../hooks/useExplanationText';

import { makeStyles } from './ExploreScreen.styles';

import type { RecommendationResult } from '../engine';

/** The ranked cities; when none meets the whole search, says what the closest ones miss. */
export function ExploreResults({ results }: { results: readonly RecommendationResult[] }) {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const tc = useContentTranslation();
  const explain = useExplanationText();
  const { data: vibes } = useVibes();
  const relaxed = results[0]?.relaxed ?? [];
  const isExact = relaxed.length === 0;
  const openCity = useCallback((cityId: string) => router.push(ROUTES.city(cityId)), [router]);

  // Translated once per result list, so the memoised cards keep the same props on re-render.
  const copyByCity = useMemo(
    () =>
      new Map(
        results.map(({ city, reasons, matchedVibes }) => [
          city.id,
          {
            reasons: reasons.map(explain),
            matches: (vibes ?? [])
              .filter((vibe) => matchedVibes.includes(vibe.id))
              .map((vibe) => tc(vibe.titleKey)),
          },
        ]),
      ),
    [results, explain, vibes, tc],
  );

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.intro}>
        <Text variant="h1" accessibilityRole="header">
          {t(isExact ? 'results.title' : 'results.closestTitle')}
        </Text>
        <Text variant="body" color="secondary">
          {isExact
            ? t('results.subtitle')
            : relaxed.map((limit) => t(`results.closest.${limit}`)).join(' ')}
        </Text>
        <Button
          variant="ghost"
          icon="options-outline"
          label={t('results.editSearch')}
          onPress={() => router.push(ROUTES.preferences)}
        />
      </View>
      <ResultCarousel results={results} copyByCity={copyByCity} onOpenCity={openCity} />
    </ScrollView>
  );
}
