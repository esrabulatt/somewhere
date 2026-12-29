import { FlatList, View } from 'react-native';

import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { destinationAreaSchema } from '@/data/schemas';
import { useCities } from '@/features/cities';
import { ROUTES } from '@/shared/constants';
import { useGoBack } from '@/shared/hooks';
import { EmptyState, Header, ListSkeleton, QueryView, Screen, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { searchRegion } from '../engine';
import { RegionCityCard } from './RegionCityCard';

import { makeStyles, REGION_SKELETON_HEIGHT } from './RegionScreen.styles';

import type { RegionChoice } from '../engine';
import type { City } from '@/data';

const SKELETON_COUNT = 3;

/** `/region/all` lists every city; any other address has to be a known region. */
const regionChoiceSchema = destinationAreaSchema.or(z.literal('all'));

function RegionList({ area, cities }: { area: RegionChoice; cities: City[] }) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const region = area === 'all' ? t('globe.anywhere') : t(`travel.area.${area}`);
  const { cities: shown, isElsewhere } = searchRegion(cities, area);
  const intro = (
    <View style={styles.intro}>
      <Text variant="eyebrow" color="secondary">
        {t('region.eyebrow')}
      </Text>
      <Text variant="h1" accessibilityRole="header">
        {region}
      </Text>
      <Text variant="bodySmall" color="secondary">
        {isElsewhere
          ? t('region.elsewhere', { region })
          : t('region.count', { count: shown.length })}
      </Text>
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

/** The cities of a region (or of every region); cities elsewhere while it has none. */
export function RegionScreen({ area }: { area: string }) {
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
          {(cities) => <RegionList area={parsed.data} cities={cities} />}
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
