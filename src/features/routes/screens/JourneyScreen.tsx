import { ScrollView, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { Button, EmptyState, ListSkeleton, QueryView, Screen, Text } from '@/shared/ui';
import { useJourneyStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { RouteDayPlanner } from '../components/RouteDayPlanner';
import { useRoute } from '../hooks/useRoute';

import { JOURNEY_SKELETON_HEIGHT, makeStyles } from './JourneyScreen.styles';

const SKELETON_COUNT = 3;

function NoJourney() {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <EmptyState
      icon="map-outline"
      title={t('journey.empty.title')}
      message={t('journey.empty.message')}
      actionLabel={t('journey.empty.action')}
      onActionPress={() => router.navigate(ROUTES.explore)}
    />
  );
}

function JourneyRoute({ routeId }: { routeId: string }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const clearJourney = useJourneyStore((state) => state.clearJourney);
  const query = useRoute(routeId);
  return (
    <QueryView
      query={query}
      loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={JOURNEY_SKELETON_HEIGHT} />}
      empty={<NoJourney />}
    >
      {(route) => (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.intro}>
            <Text variant="caption" color="secondary">
              {t('journey.title')}
            </Text>
            <Text variant="h1" accessibilityRole="header">
              {tc(route.titleKey)}
            </Text>
            <View style={styles.actions}>
              <Button
                variant="secondary"
                icon="location-outline"
                label={t('journey.openCity')}
                onPress={() => router.push(ROUTES.city(route.cityId))}
              />
              <Button
                variant="ghost"
                icon="trash-outline"
                label={t('journey.clear')}
                onPress={clearJourney}
              />
            </View>
          </View>
          <RouteDayPlanner route={route} />
        </ScrollView>
      )}
    </QueryView>
  );
}

/** My Journey tab: the route the user picked, day by day. */
export function JourneyScreen() {
  const routeId = useJourneyStore((state) => state.routeId);
  return (
    <Screen edges={['top', 'left', 'right']}>
      {routeId === null ? <NoJourney /> : <JourneyRoute routeId={routeId} />}
    </Screen>
  );
}
