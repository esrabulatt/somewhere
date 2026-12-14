import { useCallback } from 'react';

import { FlatList, View } from 'react-native';

import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { TripFiltersPanel } from '@/features/preferences';
import { MAX_SELECTED_VIBES, ROUTES } from '@/shared/constants';
import { CoverCaption, EmptyState, QueryView, Screen, Skeleton, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';
import discoverBanner from '@assets/images/landing-cover.jpg';

import { SelectionFooter } from '../components/SelectionFooter';
import { VibeCard } from '../components/VibeCard';
import { useVibes } from '../hooks/useVibes';
import { useVibeSelection } from '../hooks/useVibeSelection';

import { makeStyles } from './VibeSelectionScreen.styles';

import type { Vibe } from '@/data';
import type { ListRenderItem } from 'react-native';

const SKELETON_COUNT = 6;
const keyExtractor = (vibe: Vibe) => vibe.id;

/** Discover tab: pick 1-3 experiences in priority order, then go on to trip details. */
export function VibeSelectionScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const vibesQuery = useVibes();
  const { selectedVibes, isLimitMessageVisible, handleToggle, handleClear } = useVibeSelection();

  const renderVibe = useCallback<ListRenderItem<Vibe>>(
    ({ item }) => {
      const index = selectedVibes.indexOf(item.id);
      return (
        <VibeCard vibe={item} order={index === -1 ? null : index + 1} onToggle={handleToggle} />
      );
    },
    [selectedVibes, handleToggle],
  );

  const intro = (
    <View style={styles.intro}>
      <View style={styles.banner}>
        <Image
          source={discoverBanner}
          contentFit="cover"
          style={styles.bannerImage}
          accessible={false}
        />
        <CoverCaption
          eyebrow={t('vibes.selection.eyebrow')}
          title={t('vibes.selection.title')}
          titleVariant="h1"
        />
      </View>
      <TripFiltersPanel />
      <Text variant="h3" accessibilityRole="header">
        {t('vibes.selection.pickTitle')}
      </Text>
      <Text variant="body" color="secondary">
        {t('vibes.selection.subtitle', { max: MAX_SELECTED_VIBES })}
      </Text>
    </View>
  );

  return (
    <Screen edges={['top', 'left', 'right']}>
      <QueryView
        query={vibesQuery}
        isEmpty={(vibes) => vibes.length === 0}
        empty={<EmptyState title={t('errors.generic.title')} />}
        loading={
          <View style={styles.skeletonGrid}>
            {intro}
            {Array.from({ length: SKELETON_COUNT }, (_, i) => (
              <View key={i} style={styles.skeletonCell}>
                <Skeleton height="100%" radius="xl" />
              </View>
            ))}
          </View>
        }
      >
        {(vibes) => (
          <FlatList
            data={vibes}
            keyExtractor={keyExtractor}
            renderItem={renderVibe}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            ListHeaderComponent={intro}
          />
        )}
      </QueryView>
      <SelectionFooter
        count={selectedVibes.length}
        isLimitMessageVisible={isLimitMessageVisible}
        onClear={handleClear}
        onContinue={() => router.push(ROUTES.preferences)}
      />
    </Screen>
  );
}
