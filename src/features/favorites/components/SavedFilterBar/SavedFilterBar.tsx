import { ScrollView } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Chip } from '@/shared/ui';
import { FAVORITE_KINDS } from '@/store';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './SavedFilterBar.styles';

import type { FavoriteKind } from '@/store';

export const SAVED_FILTERS = ['all', ...FAVORITE_KINDS] as const;
export type SavedFilter = (typeof SAVED_FILTERS)[number];

export type SavedFilterBarProps = {
  value: SavedFilter;
  counts: Record<FavoriteKind, number>;
  onChange: (filter: SavedFilter) => void;
};

function countFor(filter: SavedFilter, counts: Record<FavoriteKind, number>): number {
  return filter === 'all' ? counts.city + counts.route + counts.experience : counts[filter];
}

/** Type filter over the saved items; each chip shows how many items it holds. */
export function SavedFilterBar({ value, counts, onChange }: SavedFilterBarProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.bar}
      accessibilityRole="tablist"
      accessibilityLabel={t('favorites.filtersA11y')}
    >
      {SAVED_FILTERS.map((filter) => (
        <Chip
          key={filter}
          label={t(`favorites.filters.${filter}`, { count: countFor(filter, counts) })}
          isSelected={filter === value}
          onPress={() => onChange(filter)}
          testID={`saved-filter-${filter}`}
        />
      ))}
    </ScrollView>
  );
}
