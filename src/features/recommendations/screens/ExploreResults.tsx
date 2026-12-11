import { useCallback } from 'react';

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

export function ExploreResults({ results }: { results: readonly RecommendationResult[] }) {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const explain = useExplanationText();
  const openCity = useCallback((cityId: string) => router.push(ROUTES.city(cityId)), [router]);

  const renderResult = useCallback<ListRenderItem<RecommendationResult>>(
    ({ item }) => (
      <CityResultCard result={item} reasons={item.reasons.map(explain)} onPress={openCity} />
    ),
    [explain, openCity],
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
