import { ScrollView, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useRecommendations } from '@/features/recommendations';
import { ROUTES } from '@/shared/constants';
import { Button, Header, Screen, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { BudgetField } from '../components/BudgetField';
import { TripScopePicker } from '../components/TripScopePicker';

import { makeStyles } from './TripFiltersScreen.styles';

/**
 * Step 2 of the search, after the vibes: where to go and how much to spend. Both are hard
 * limits on the results; the live count shows what is left before moving on.
 */
export function TripFiltersScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const count = useRecommendations().data?.length;

  return (
    <Screen edges={['top', 'bottom', 'left', 'right']}>
      <Header onBackPress={router.back} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.intro}>
          <Text variant="eyebrow" color="brand">
            {t('filters.step')}
          </Text>
          <Text variant="h1" accessibilityRole="header">
            {t('filters.title')}
          </Text>
          <Text variant="body" color="secondary">
            {t('filters.subtitle')}
          </Text>
        </View>
        <TripScopePicker />
        <BudgetField />
        <Button
          variant="ghost"
          icon="options-outline"
          label={t('filters.more')}
          onPress={() => router.push(ROUTES.preferences)}
        />
      </ScrollView>
      <View style={styles.footer}>
        {count !== undefined && (
          <Text
            variant="bodySmall"
            color={count === 0 ? 'accent' : 'secondary'}
            accessibilityLiveRegion="polite"
            testID="filters-count"
          >
            {count === 0 ? t('filters.none') : t('filters.count', { count })}
          </Text>
        )}
        <Button
          label={t('filters.show')}
          icon="arrow-forward"
          onPress={() => router.dismissTo(ROUTES.explore)}
          isFullWidth
          testID="filters-show"
        />
      </View>
    </Screen>
  );
}
