import { FlatList, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { destinationAreaSchema } from '@/data/schemas';
import { useCities } from '@/features/cities';
import { ROUTES } from '@/shared/constants';
import { useGoBack } from '@/shared/hooks';
import { Chip, EmptyState, Header, ListSkeleton, QueryView, Screen, Text } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';
import { useThemedStyles } from '@/theme';

import { parseBudgetParam, searchRegion } from '../engine';
import { RegionCityCard } from './RegionCityCard';

import { makeStyles, REGION_SKELETON_HEIGHT } from './RegionScreen.styles';

import type { RegionChoice } from '../engine';
import type { City } from '@/data';

const SKELETON_COUNT = 3;

/** `/region/all` lists every city; any other address has to be a known region. */
const regionChoiceSchema = destinationAreaSchema.or(z.literal('all'));

type RegionListProps = { area: RegionChoice; budget: number | undefined; cities: City[] };

function RegionList({ area, budget, cities }: RegionListProps) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const region = area === 'all' ? t('globe.anywhere') : t(`travel.area.${area}`);
  const { cities: shown, instead } = searchRegion(cities, area, budget);
  const clearBudget = () => router.replace(ROUTES.region(area));
  const intro = (
    <View style={styles.intro}>
      <Text variant="eyebrow" color="secondary">
        {t('region.eyebrow')}
      </Text>
      <Text variant="h1" accessibilityRole="header">
        {region}
      </Text>
      <Text variant="bodySmall" color="secondary">
        {instead === null
          ? t('region.count', { count: shown.length })
          : t(instead === 'elsewhere' ? 'region.elsewhere' : 'region.overBudget', { region })}
      </Text>
      {budget !== undefined && (
        <View style={styles.filters}>
          <Chip
            label={t('region.budget', { amount: formatMoney(budget, i18n.language) })}
            icon="close"
            isSelected
            accessibilityHint={t('region.anyBudget')}
            onPress={clearBudget}
            testID="region-budget"
          />
        </View>
      )}
    </View>
  );
  return (
    <FlatList
      data={shown}
      keyExtractor={(city) => city.id}
      renderItem={({ item }) => <RegionCityCard city={item} />}
      ListHeaderComponent={intro}
      contentContainerStyle={styles.list}
      testID="region-list"
    />
  );
}

/**
 * The cities of a region (or of every region) within the budget picked on the globe, cheapest first; when there are
 * none, the closest alternatives and why.
 */
export function RegionScreen({ area, budget }: { area: string; budget: string }) {
  const { t } = useTranslation();
  const goBack = useGoBack(ROUTES.discover);
  const query = useCities();
  const parsed = regionChoiceSchema.safeParse(area);
  return (
    <Screen edges={['top', 'left', 'right']}>
      <Header onBackPress={goBack} />
      {parsed.success ? (
        <QueryView
          query={query}
          loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={REGION_SKELETON_HEIGHT} />}
          empty={null}
        >
          {(cities) => (
            <RegionList area={parsed.data} budget={parseBudgetParam(budget)} cities={cities} />
          )}
        </QueryView>
      ) : (
        <EmptyState
          icon="help-circle-outline"
          title={t('region.notFound.title')}
          message={t('region.notFound.message')}
        />
      )}
    </Screen>
  );
}
