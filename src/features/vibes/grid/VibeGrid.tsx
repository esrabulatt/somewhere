import { useWindowDimensions, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { HOME_VIBE_IDS } from '@/shared/constants';
import { EmptyState, QueryView, Skeleton } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { VibeCard } from '../components/VibeCard';
import { useVibes } from '../hooks/useVibes';

import { makeStyles } from './VibeGrid.styles';

import type { Vibe } from '@/data';
import type { ToggleVibeResult } from '@/store';

/** Below this width, or with text this much larger, two cards side by side get too tight. */
const TWO_COLUMN_WIDTH = 320;
const ONE_COLUMN_FONT_SCALE = 1.4;
const SKELETON_COUNT = 4;

export type VibeGridProps = {
  /** In picking order. */
  selectedVibes: readonly string[];
  onToggle: (vibeId: string) => ToggleVibeResult;
};

function homeVibes(vibes: readonly Vibe[]): Vibe[] {
  return HOME_VIBE_IDS.flatMap((id) => vibes.filter((vibe) => vibe.id === id));
}

function inRows<T>(items: readonly T[], columns: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / columns) }, (_, row) =>
    items.slice(row * columns, (row + 1) * columns),
  );
}

/** The home screen's experiences as photo cards, two to a row. */
export function VibeGrid({ selectedVibes, onToggle }: VibeGridProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const query = useVibes();
  const { width, fontScale } = useWindowDimensions();
  const columns = width < TWO_COLUMN_WIDTH || fontScale >= ONE_COLUMN_FONT_SCALE ? 1 : 2;

  return (
    <QueryView
      query={query}
      isEmpty={(vibes) => homeVibes(vibes).length === 0}
      empty={<EmptyState title={t('errors.generic.title')} />}
      loading={
        <View style={styles.grid}>
          {inRows(Array.from({ length: SKELETON_COUNT }), columns).map((row, index) => (
            <View key={index} style={styles.row}>
              {row.map((_, cell) => (
                <View key={cell} style={styles.skeleton}>
                  <Skeleton height="100%" radius="xl" />
                </View>
              ))}
            </View>
          ))}
        </View>
      }
    >
      {(vibes) => (
        <View style={styles.grid}>
          {inRows(homeVibes(vibes), columns).map((row) => (
            <View key={row.map((vibe) => vibe.id).join()} style={styles.row}>
              {row.map((vibe) => {
                const index = selectedVibes.indexOf(vibe.id);
                return (
                  <VibeCard
                    key={vibe.id}
                    vibe={vibe}
                    order={index === -1 ? null : index + 1}
                    onToggle={onToggle}
                  />
                );
              })}
            </View>
          ))}
        </View>
      )}
    </QueryView>
  );
}
