import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { ProgressBar, Text } from '@/shared/ui';
import { haptics } from '@/shared/utils';
import { useJourneyStore } from '@/store';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './PackingChecklist.styles';

import type { TripPlan } from '@/features/planner';

const PERCENT = 100;

type PackingChecklistProps = {
  cityId: string;
  plan: Pick<TripPlan, 'packing' | 'packedItemIds' | 'season'>;
};

/** A short packing list for the city's season; ticks are kept with the plan. */
export function PackingChecklist({ cityId, plan }: PackingChecklistProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const togglePacked = useJourneyStore((state) => state.togglePacked);
  const { packing, packedItemIds } = plan;
  const done = packing.filter((item) => packedItemIds.includes(item)).length;
  const toggle = (item: string) => {
    haptics.light();
    togglePacked(cityId, item);
  };
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text variant="bodySmall" color="secondary">
          {t('planner.packing.season', { season: t(`travel.season.${plan.season}`) })}
        </Text>
        <Text variant="label" testID="plan-packing-progress">
          {t('planner.packing.progress', { done, total: packing.length })}
        </Text>
      </View>
      <ProgressBar
        value={packing.length === 0 ? 0 : (done / packing.length) * PERCENT}
        color={theme.colors.success}
      />
      {packing.map((item) => {
        const isChecked = packedItemIds.includes(item);
        return (
          <Pressable
            key={item}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isChecked }}
            onPress={() => toggle(item)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            testID={`plan-pack-${item}`}
          >
            <Ionicons
              name={isChecked ? 'checkbox' : 'square-outline'}
              size={theme.sizes.iconMd}
              color={isChecked ? theme.colors.success : theme.colors.textMuted}
            />
            <Text variant="body" color={isChecked ? 'muted' : 'primary'} style={styles.label}>
              {t(`planner.packing.items.${item}`)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
