import { FlatList, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { destinationAreaSchema } from '@/data/schemas';
import { useCities } from '@/features/cities';
import { ROUTES } from '@/shared/constants';
import { useGoBack } from '@/shared/hooks';
import { Chip, EmptyState, Header, ListSkeleton, QueryView, Screen, Text } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';
import { useThemedStyles } from '@/theme';

import { citiesForRegion, parseBudgetParam } from '../engine';
import { RegionCityCard } from './RegionCityCard';

import { makeStyles, REGION_SKELETON_HEIGHT } from './RegionScreen.styles';

import type { City, DestinationArea } from '@/data';

const SKELETON_COUNT = 3;

type RegionListProps = { area: DestinationArea; budget: number | undefined; cities: City[] };

function RegionList({ area, budget, cities }: RegionListProps) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const region = t(`travel.area.${area}`);
  const inRegion = citiesForRegion(cities, area, undefined);
  const shown = citiesForRegion(cities, area, budget);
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
        {t('region.count', { count: shown.length })}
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
  const empty =
    inRegion.length === 0 ? (
      <EmptyState
        icon="time-outline"
        title={t('region.soon.title')}
        message={t('region.soon.message', { region })}
      />
    ) : (
      <EmptyState
        icon="wallet-outline"
        title={t('region.empty.title')}
        message={t('region.empty.message')}
        actionLabel={t('region.empty.action')}
        onActionPress={clearBudget}
      />
    );
  return (
    <FlatList
      data={shown}
      keyExtractor={(city) => city.id}
      renderItem={({ item }) => <RegionCityCard city={item} />}
      ListHeaderComponent={intro}
      ListEmptyComponent={empty}
      contentContainerStyle={styles.list}
      testID="region-list"
    />
  );
}

/** A region's cities within the budget picked on the globe, cheapest first. */
export function RegionScreen({ area, budget }: { area: string; budget: string }) {
  const { t } = useTranslation();
  const goBack = useGoBack(ROUTES.discover);
  const query = useCities();
  const parsed = destinationAreaSchema.safeParse(area);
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
