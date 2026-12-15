import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { useFormatDuration } from '@/shared/hooks';
import { Card, IconButton, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './Itinerary.styles';

import type { RouteStop } from '@/data';
import type { PlannedDay } from '@/features/planner';

type StopRowProps = {
  stop: RouteStop;
  onRemove: ((stopId: string) => void) | undefined;
};

function StopRow({ stop, onRemove }: StopRowProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  const formatDuration = useFormatDuration();
  return (
    <View style={styles.stop} testID={`plan-stop-${stop.id}`}>
      <Text variant="label" color="brand" style={styles.time}>
        {stop.time ?? ''}
      </Text>
      <View style={styles.stopBody}>
        <Text variant="label">{stop.name}</Text>
        <Text variant="caption" color="secondary">
          {formatDuration(stop.durationMinutes)}
        </Text>
        {stop.noteKey !== undefined && (
          <Text variant="bodySmall" color="secondary">
            {tc(stop.noteKey)}
          </Text>
        )}
      </View>
      {onRemove && (
        <IconButton
          icon="close-circle-outline"
          accessibilityLabel={t('planner.itinerary.remove', { name: stop.name })}
          onPress={() => onRemove(stop.id)}
          testID={`plan-remove-${stop.id}`}
        />
      )}
    </View>
  );
}

type DayPlanProps = {
  day: PlannedDay;
  /** Without it the plan is read-only. */
  onRemove?: (stopId: string) => void;
};

/** One day of the plan, split into morning, afternoon and evening. */
export function DayPlan({ day, onRemove }: DayPlanProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  return (
    <Card>
      <View style={styles.day}>
        <Text variant="h3" accessibilityRole="header">
          {t('planner.itinerary.day', { day: day.dayNumber, title: tc(day.titleKey) })}
        </Text>
        {day.parts.map(({ part, stops }) => (
          <View key={part} style={styles.part}>
            <Text variant="eyebrow" color="secondary">
              {t(`planner.itinerary.parts.${part}`)}
            </Text>
            {stops.length === 0 ? (
              <Text variant="bodySmall" color="muted">
                {t('planner.itinerary.free')}
              </Text>
            ) : (
              stops.map((stop) => <StopRow key={stop.id} stop={stop} onRemove={onRemove} />)
            )}
          </View>
        ))}
      </View>
    </Card>
  );
}
