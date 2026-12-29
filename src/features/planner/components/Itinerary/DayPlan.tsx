import { Fragment } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { TravelTimes } from '@/features/travel';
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

/** One day of the plan by part of the day, with how long it takes from stop to stop. */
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
              partStops.map((stop) => {
                const previous = stops[stops.indexOf(stop) - 1];
                return (
                  <Fragment key={stop.key}>
                    {previous !== undefined && (
                      <View style={styles.leg}>
                        <TravelTimes from={previous} to={stop} testID={`plan-leg-${stop.key}`} />
                      </View>
                    )}
                    <StopRow
                      stop={stop}
                      isFirst={previous === undefined}
                      isLast={stop === stops.at(-1)}
                      controls={editor}
                    />
                  </Fragment>
                );
              })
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
