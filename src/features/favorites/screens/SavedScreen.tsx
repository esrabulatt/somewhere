import { useCallback, useMemo } from 'react';

import { FlatList } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useCities } from '@/features/cities';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { EmptyState, ListRow, ListSkeleton, QueryView, Screen, Text } from '@/shared/ui';
import { useFavoritesStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { makeStyles, SAVED_ROW_HEIGHT } from './SavedScreen.styles';

import type { City } from '@/data';
import type { ListRenderItem } from 'react-native';

const SKELETON_COUNT = 3;
const keyExtractor = (city: City) => city.id;

/** Saved tab: the cities the user saved, newest first. */
export function SavedScreen() {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const savedIds = useFavoritesStore((state) => state.ids.city);
  const citiesQuery = useCities();
  const cities = citiesQuery.data;
  const saved = useMemo(() => {
    if (cities === undefined) {
      return undefined;
    }
    const byId = new Map(cities.map((city) => [city.id, city]));
    return savedIds.flatMap((id) => byId.get(id) ?? []);
  }, [cities, savedIds]);

  const renderCity = useCallback<ListRenderItem<City>>(
    ({ item }) => (
      <ListRow
        icon="heart"
        title={item.name}
        subtitle={`${item.region}, ${tc(countryContentKey(item.countryCode))}`}
        onPress={() => router.push(ROUTES.city(item.id))}
      />
    ),
    [router, tc],
  );

  return (
    <Screen edges={['top', 'left', 'right']}>
      <QueryView
        query={{ data: saved, isError: citiesQuery.isError, refetch: citiesQuery.refetch }}
        isEmpty={(items) => items.length === 0}
        loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={SAVED_ROW_HEIGHT} />}
        empty={
          <EmptyState
            icon="heart-outline"
            title={t('favorites.empty.title')}
            message={t('favorites.empty.message')}
            actionLabel={t('favorites.empty.action')}
            onActionPress={() => router.navigate(ROUTES.discover)}
          />
        }
      >
        {(items) => (
          <FlatList
            data={items}
            keyExtractor={keyExtractor}
            renderItem={renderCity}
            contentContainerStyle={styles.list}
            ListHeaderComponent={
              <Text variant="h1" accessibilityRole="header" style={styles.title}>
                {t('favorites.title')}
              </Text>
            }
          />
        )}
      </QueryView>
    </Screen>
  );
}
