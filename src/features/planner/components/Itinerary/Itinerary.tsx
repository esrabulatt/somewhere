import { useState } from 'react';

import { View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { TravelNote } from '@/features/travel';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { Button, Chip, Skeleton, Text } from '@/shared/ui';
import { useJourneyStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { DayPlan } from './DayPlan';

import { makeStyles } from './Itinerary.styles';

import type { TripPlan } from '@/features/planner';

const SKELETON_HEIGHT = 240;

/** The day plan: pick a route, then add, reorder or take out stops and put them back. */
export function Itinerary({ cityId, plan }: { cityId: string; plan: TripPlan }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const setRoute = useJourneyStore((state) => state.setRoute);
  const toggleStop = useJourneyStore((state) => state.toggleStop);
  const [isEditing, setIsEditing] = useState(false);
  const { route, routes, itinerary, removed, editorFor } = plan;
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
      {plan.isExtended && (
        <Text variant="bodySmall" color="secondary">
          {t('planner.itinerary.extended', {
            count: itinerary.length,
            routeDays: route.durationDays,
          })}
        </Text>
      )}
      <Button
        variant="secondary"
        icon={isEditing ? 'checkmark' : 'create-outline'}
        label={t(isEditing ? 'planner.itinerary.editDone' : 'planner.itinerary.edit')}
        onPress={() => setIsEditing(!isEditing)}
        testID="plan-edit"
      />
      {itinerary.map((day) => (
        <DayPlan key={day.dayNumber} day={day} {...(isEditing && { editor: editorFor(day) })} />
      ))}
      <TravelNote />
      {removed.length > 0 && (
        <View style={styles.removed}>
          <Text variant="label" color="secondary">
            {t('planner.itinerary.removedTitle')}
          </Text>
          <View style={styles.chips}>
            {removed.map((stop) => (
              <Chip
                key={stop.id}
                icon="add"
                label={stop.name}
                accessibilityHint={t('planner.itinerary.restore', { name: stop.name })}
                onPress={() => toggleStop(cityId, route.id, stop.id)}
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
