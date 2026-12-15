import { View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { Button, Chip, Skeleton, Text } from '@/shared/ui';
import { useJourneyStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { DayPlan } from './DayPlan';

import { makeStyles } from './Itinerary.styles';

import type { TripPlan } from '@/features/planner';

const SKELETON_HEIGHT = 240;

/** The editable two-day plan: pick a route, take stops out and put them back. */
export function Itinerary({ cityId, plan }: { cityId: string; plan: TripPlan }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const setRoute = useJourneyStore((state) => state.setRoute);
  const toggleStop = useJourneyStore((state) => state.toggleStop);
  const { route, routes, itinerary, removed } = plan;
  if (plan.isRouteLoading) {
    return <Skeleton height={SKELETON_HEIGHT} />;
  }
  if (route === undefined) {
    return (
      <Text variant="bodySmall" color="secondary">
        {t('planner.itinerary.empty')}
      </Text>
    );
  }
  const removeStop = (stopId: string) => toggleStop(cityId, route.id, stopId);
  return (
    <View style={styles.root}>
      {routes.length > 1 && (
        <View
          style={styles.routes}
          accessibilityRole="radiogroup"
          accessibilityLabel={t('planner.itinerary.routesA11y')}
        >
          {routes.map((item) => (
            <Chip
              key={item.id}
              label={tc(item.titleKey)}
              isSelected={item.id === route.id}
              onPress={() => setRoute(cityId, item.id)}
              testID={`plan-route-${item.id}`}
            />
          ))}
        </View>
      )}
      {itinerary.map((day) => (
        <DayPlan key={day.dayNumber} day={day} onRemove={removeStop} />
      ))}
      {removed.length > 0 && (
        <View style={styles.removed}>
          <Text variant="label" color="secondary">
            {t('planner.itinerary.removedTitle')}
          </Text>
          <View style={styles.removedChips}>
            {removed.map((stop) => (
              <Chip
                key={stop.id}
                icon="add"
                label={stop.name}
                accessibilityHint={t('planner.itinerary.restore', { name: stop.name })}
                onPress={() => removeStop(stop.id)}
                testID={`plan-restore-${stop.id}`}
              />
            ))}
          </View>
        </View>
      )}
      <Button
        variant="ghost"
        icon="map-outline"
        label={t('planner.itinerary.openRoute')}
        onPress={() => router.push(ROUTES.route(route.id))}
      />
    </View>
  );
}
