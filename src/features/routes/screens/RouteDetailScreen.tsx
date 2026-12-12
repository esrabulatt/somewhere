import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { Button, DetailLayout, FavoriteButton, Text } from '@/shared/ui';
import { useFavoriteToggle, useJourneyStore } from '@/store';

import { RouteDayPlanner } from '../components/RouteDayPlanner';
import { useRoute } from '../hooks/useRoute';

import type { Route } from '@/data';

function SaveRouteButton({ routeId }: { routeId: string }) {
  const [isSaved, toggle] = useFavoriteToggle('route', routeId);
  return <FavoriteButton isSaved={isSaved} onToggle={toggle} testID="route-save" />;
}

function JourneyButton({ routeId }: { routeId: string }) {
  const { t } = useTranslation();
  const isJourney = useJourneyStore((state) => state.routeId === routeId);
  const setJourneyRoute = useJourneyStore((state) => state.setJourneyRoute);
  return (
    <Button
      variant={isJourney ? 'secondary' : 'primary'}
      icon={isJourney ? 'checkmark-circle' : 'flag-outline'}
      label={isJourney ? t('route.isJourney') : t('route.setJourney')}
      onPress={() => setJourneyRoute(routeId)}
      isDisabled={isJourney}
      isFullWidth
      testID="route-set-journey"
    />
  );
}

function RouteDetailContent({ route }: { route: Route }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  return (
    <>
      <Text variant="h1" accessibilityRole="header">
        {tc(route.titleKey)}
      </Text>
      <Text variant="label" color="secondary">
        {t('city.routeDays', { days: route.durationDays })}
      </Text>
      <JourneyButton routeId={route.id} />
      <RouteDayPlanner route={route} />
    </>
  );
}

export function RouteDetailScreen({ routeId }: { routeId: string }) {
  const { t } = useTranslation();
  const router = useRouter();
  const query = useRoute(routeId);
  return (
    <DetailLayout
      query={query}
      onBackPress={router.back}
      notFoundTitle={t('route.notFound.title')}
      notFoundMessage={t('route.notFound.message')}
      renderActions={(route) => <SaveRouteButton routeId={route.id} />}
    >
      {(route) => <RouteDetailContent route={route} />}
    </DetailLayout>
  );
}
