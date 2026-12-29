import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { Card, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { AddStop } from './AddStop';
import { StopRow } from './StopRow';

import { makeStyles } from './Itinerary.styles';

import type { DayEditor, PlannedDay } from '@/features/planner';

type DayPlanProps = {
  day: PlannedDay;
  /** Without it the plan is read-only. */
  editor?: DayEditor;
};

/** One day of the plan, split into morning, afternoon and evening. */
export function DayPlan({ day, editor }: DayPlanProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  const stops = day.parts.flatMap((part) => part.stops);
  return (
    <Card>
      <View style={styles.day}>
        <Text variant="h3" accessibilityRole="header">
          {t('planner.itinerary.day', {
            day: day.dayNumber,
            title: day.titleKey === null ? t('planner.itinerary.freeDay') : tc(day.titleKey),
          })}
        </Text>
        {day.parts.map(({ part, stops: partStops }) => (
          <View key={part} style={styles.part}>
            <Text variant="eyebrow" color="secondary">
              {t(`planner.itinerary.parts.${part}`)}
            </Text>
            {partStops.length === 0 ? (
              <Text variant="bodySmall" color="muted">
                {t('planner.itinerary.free')}
              </Text>
            ) : (
              partStops.map((stop) => (
                <StopRow
                  key={stop.key}
                  stop={stop}
                  isFirst={stop === stops[0]}
                  isLast={stop === stops.at(-1)}
                  controls={editor}
                />
              ))
            )}
          </View>
        ))}
        {editor !== undefined && editor.addable.length > 0 && (
          <AddStop dayNumber={day.dayNumber} stops={editor.addable} onAdd={editor.onAdd} />
        )}
      </View>
    </Card>
  );
}
