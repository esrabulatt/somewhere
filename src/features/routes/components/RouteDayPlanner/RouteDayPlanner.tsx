import { useMemo, useState } from 'react';

import { ScrollView, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { TravelNote } from '@/features/travel';
import { useContentTranslation } from '@/lib';
import { Chip, PlaceMap, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { RouteTimeline } from '../RouteTimeline';

import { makeStyles } from './RouteDayPlanner.styles';

import type { Route } from '@/data';
import type { MapPoint } from '@/shared/ui';

/** Day tabs over the selected day's map (stops joined in order) and its timeline. */
export function RouteDayPlanner({ route }: { route: Route }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  const [dayNumber, setDayNumber] = useState(1);
  const day = route.days.find((item) => item.dayNumber === dayNumber) ?? route.days[0];
  const points = useMemo<MapPoint[]>(
    () =>
      day?.stops.map((stop) => ({
        id: stop.id,
        title: stop.name,
        coordinates: stop.coordinates,
      })) ?? [],
    [day],
  );
  if (day === undefined) {
    return null;
  }

  return (
    <View style={styles.root}>
      {route.days.length > 1 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
          accessibilityRole="tablist"
          accessibilityLabel={t('route.daysA11y')}
        >
          {route.days.map((item) => (
            <Chip
              key={item.dayNumber}
              label={t('route.day', { day: item.dayNumber })}
              isSelected={item.dayNumber === day.dayNumber}
              onPress={() => setDayNumber(item.dayNumber)}
            />
          ))}
        </ScrollView>
      )}
      <Text variant="h3" accessibilityRole="header">
        {`${t('route.day', { day: day.dayNumber })} · ${tc(day.titleKey)}`}
      </Text>
      <PlaceMap
        points={points}
        isPathShown
        accessibilityLabel={t('route.mapA11y', { day: day.dayNumber, count: points.length })}
        testID="route-map"
      />
      <RouteTimeline stops={day.stops} />
      {day.stops.length > 1 && <TravelNote />}
    </View>
  );
}
