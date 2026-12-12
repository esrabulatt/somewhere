import { useCallback, useMemo } from 'react';

import { FlatList, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { Button, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { CityResultCard } from '../components/CityResultCard';
import { useExplanationText } from '../hooks/useExplanationText';

import { makeStyles } from './ExploreScreen.styles';

import type { RecommendationResult } from '../engine';
import type { ListRenderItem } from 'react-native';

const keyExtractor = (result: RecommendationResult) => result.city.id;
const NO_REASONS: readonly string[] = [];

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

  const renderResult = useCallback<ListRenderItem<RecommendationResult>>(
    ({ item }) => (
      <CityResultCard
        result={item}
        reasons={reasonsByCity.get(item.city.id) ?? NO_REASONS}
        onPress={openCity}
      />
    ),
    [reasonsByCity, openCity],
  );

  return (
    <FlatList
      data={results}
      keyExtractor={keyExtractor}
      renderItem={renderResult}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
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
      }
    />
  );
}
