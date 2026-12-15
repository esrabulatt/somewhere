import { useCallback, useMemo } from 'react';

import { ScrollView, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { Button, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { ResultCarousel } from '../components/ResultCarousel';
import { useExplanationText } from '../hooks/useExplanationText';

import { makeStyles } from './ExploreScreen.styles';

import type { RecommendationResult } from '../engine';

export function ExploreResults({ results }: { results: readonly RecommendationResult[] }) {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const explain = useExplanationText();
  const openCity = useCallback((cityId: string) => router.push(ROUTES.city(cityId)), [router]);

  // Translated once per result list, so the memoised cards keep the same props on re-render.
  const reasonsByCity = useMemo(
    () => new Map(results.map((result) => [result.city.id, result.reasons.map(explain)])),
    [results, explain],
  );

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.intro}>
        <Text variant="h1" accessibilityRole="header">
          {t('results.title')}
        </Text>
        <Text variant="body" color="secondary">
          {t('results.subtitle')}
        </Text>
        <Button
          variant="ghost"
          icon="options-outline"
          label={t('results.editSearch')}
          onPress={() => router.push(ROUTES.preferences)}
        />
      </View>
      <ResultCarousel results={results} reasonsByCity={reasonsByCity} onOpenCity={openCity} />
    </ScrollView>
  );
}
