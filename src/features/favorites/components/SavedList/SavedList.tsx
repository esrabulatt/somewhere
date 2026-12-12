import { useCallback, useMemo } from 'react';

import { SectionList } from 'react-native';

import { useTranslation } from 'react-i18next';

import { EmptyState, ListRow, Text } from '@/shared/ui';
import { FAVORITE_KINDS } from '@/store';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './SavedList.styles';

import type { SavedFilter } from '../SavedFilterBar';
import type { IconName } from '@/shared/types';
import type { FavoriteKind } from '@/store';
import type { ReactElement } from 'react';
import type { SectionListData, SectionListRenderItem } from 'react-native';

export type SavedItem = { kind: FavoriteKind; id: string; title: string; subtitle: string };
/** Saved items per kind, newest first. */
export type SavedItems = Record<FavoriteKind, SavedItem[]>;

type SavedSection = { kind: FavoriteKind; title: string };

export type SavedListProps = {
  items: SavedItems;
  filter: SavedFilter;
  header: ReactElement;
  onOpen: (item: SavedItem) => void;
};

const KIND_ICONS: Record<FavoriteKind, IconName> = {
  city: 'location-outline',
  route: 'map-outline',
  experience: 'sparkles-outline',
};

const keyExtractor = (item: SavedItem) => `${item.kind}:${item.id}`;

/** Saved items grouped by kind; a single kind is shown without section titles. */
export function SavedList({ items, filter, header, onOpen }: SavedListProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const sections = useMemo(() => {
    const kinds = filter === 'all' ? FAVORITE_KINDS : [filter];
    return kinds
      .map((kind) => ({ kind, title: t(`favorites.sections.${kind}`), data: items[kind] }))
      .filter((section) => section.data.length > 0);
  }, [filter, items, t]);

  const renderItem = useCallback<SectionListRenderItem<SavedItem, SavedSection>>(
    ({ item }) => (
      <ListRow
        icon={KIND_ICONS[item.kind]}
        title={item.title}
        subtitle={item.subtitle}
        onPress={() => onOpen(item)}
      />
    ),
    [onOpen],
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: SectionListData<SavedItem, SavedSection> }) => (
      <Text variant="h3" accessibilityRole="header" style={styles.sectionTitle}>
        {section.title}
      </Text>
    ),
    [styles.sectionTitle],
  );

  return (
    <SectionList
      sections={sections}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      {...(filter === 'all' && { renderSectionHeader })}
      stickySectionHeadersEnabled={false}
      contentContainerStyle={styles.list}
      ListHeaderComponent={header}
      {...(filter !== 'all' && {
        ListEmptyComponent: (
          <EmptyState
            icon={KIND_ICONS[filter]}
            title={t(`favorites.emptyKind.${filter}`)}
            message={t('favorites.emptyKind.message')}
          />
        ),
      })}
    />
  );
}
