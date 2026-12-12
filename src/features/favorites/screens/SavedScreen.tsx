import { useCallback, useState } from 'react';

import { View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { EmptyState, ListSkeleton, QueryView, Screen, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { SavedFilterBar } from '../components/SavedFilterBar';
import { SavedList } from '../components/SavedList';
import { useSavedItems } from '../hooks/useSavedItems';

import { makeStyles, SAVED_ROW_HEIGHT } from './SavedScreen.styles';

import type { SavedFilter } from '../components/SavedFilterBar';
import type { SavedItem, SavedItems } from '../components/SavedList';

const SKELETON_COUNT = 3;
const DETAIL_PATHS = { city: ROUTES.city, route: ROUTES.route, experience: ROUTES.experience };

const isNothingSaved = (items: SavedItems) =>
  items.city.length + items.route.length + items.experience.length === 0;

/** Saved tab: saved cities, routes and experiences, filterable by type. */
export function SavedScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const [filter, setFilter] = useState<SavedFilter>('all');
  const saved = useSavedItems();
  const openItem = useCallback(
    (item: SavedItem) => router.push(DETAIL_PATHS[item.kind](item.id)),
    [router],
  );

  return (
    <Screen edges={['top', 'left', 'right']}>
      <QueryView
        query={saved}
        isEmpty={isNothingSaved}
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
          <SavedList
            items={items}
            filter={filter}
            onOpen={openItem}
            header={
              <View style={styles.header}>
                <Text variant="h1" accessibilityRole="header">
                  {t('favorites.title')}
                </Text>
                <SavedFilterBar
                  value={filter}
                  onChange={setFilter}
                  counts={{
                    city: items.city.length,
                    route: items.route.length,
                    experience: items.experience.length,
                  }}
                />
              </View>
            }
          />
        )}
      </QueryView>
    </Screen>
  );
}
