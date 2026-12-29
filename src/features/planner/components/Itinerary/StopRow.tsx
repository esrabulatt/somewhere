import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { useFormatDuration } from '@/shared/hooks';
import { IconButton, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './Itinerary.styles';

import type { DayEditor, PlannedStop } from '@/features/planner';

type StopRowProps = {
  stop: PlannedStop;
  isFirst: boolean;
  isLast: boolean;
  /** Without them the stop is read-only. */
  controls: Pick<DayEditor, 'onMove' | 'onRemove'> | undefined;
};

/** A stop of the plan and, while editing, the buttons that move it or take it out. */
export function StopRow({ stop, isFirst, isLast, controls }: StopRowProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  const formatDuration = useFormatDuration();
  const { key, name } = stop;
  const duration = formatDuration(stop.durationMinutes);
  return (
    <View style={styles.stop} testID={`plan-stop-${key}`}>
      <Text variant="label" color="brand" style={styles.time}>
        {stop.time ?? ''}
      </Text>
      <View style={styles.stopBody}>
        <Text variant="label">{name}</Text>
        <Text variant="caption" color="secondary">
          {stop.isAdded ? t('planner.itinerary.addedStop', { duration }) : duration}
        </Text>
        {stop.noteKey !== undefined && (
          <Text variant="bodySmall" color="secondary">
            {tc(stop.noteKey)}
          </Text>
        )}
        {controls && (
          <View style={styles.controls}>
            <IconButton
              icon="arrow-up"
              accessibilityLabel={t('planner.itinerary.moveUp', { name })}
              onPress={() => controls.onMove(stop, -1)}
              isDisabled={isFirst}
              testID={`plan-up-${key}`}
            />
            <IconButton
              icon="arrow-down"
              accessibilityLabel={t('planner.itinerary.moveDown', { name })}
              onPress={() => controls.onMove(stop, 1)}
              isDisabled={isLast}
              testID={`plan-down-${key}`}
            />
            <IconButton
              icon="close-circle-outline"
              accessibilityLabel={t('planner.itinerary.remove', { name })}
              onPress={() => controls.onRemove(stop)}
              testID={`plan-remove-${key}`}
            />
          </View>
        )}
      </View>
    </View>
  );
}
