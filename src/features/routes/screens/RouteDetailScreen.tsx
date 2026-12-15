import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { useGoBack } from '@/shared/hooks';
import { Button, DetailLayout, FavoriteButton, Text } from '@/shared/ui';
import { selectDraft, useFavoriteToggle, useJourneyStore } from '@/store';

import { RouteDayPlanner } from '../components/RouteDayPlanner';
import { useRoute } from '../hooks/useRoute';

import type { Route } from '@/data';

function SaveRouteButton({ routeId }: { routeId: string }) {
  const [isSaved, toggle] = useFavoriteToggle('route', routeId);
  return <FavoriteButton isSaved={isSaved} onToggle={toggle} testID="route-save" />;
}

function JourneyButton({ route }: { route: Route }) {
  const { t } = useTranslation();
  const isJourney = useJourneyStore(
    (state) =>
      state.activeCityId === route.cityId && selectDraft(state, route.cityId).routeId === route.id,
  );
  const startJourney = useJourneyStore((state) => state.startJourney);
  return (
    <Button
      variant={isJourney ? 'secondary' : 'primary'}
      icon={isJourney ? 'checkmark-circle' : 'flag-outline'}
      label={isJourney ? t('route.isJourney') : t('route.setJourney')}
      onPress={() => startJourney(route.cityId, route.id)}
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
      <JourneyButton route={route} />
      <RouteDayPlanner route={route} />
    </>
  );
}

export function RouteDetailScreen({ routeId }: { routeId: string }) {
  const { t } = useTranslation();
  const goBack = useGoBack();
  const query = useRoute(routeId);
  return (
    <DetailLayout
      query={query}
      onBackPress={goBack}
      notFoundTitle={t('route.notFound.title')}
      notFoundMessage={t('route.notFound.message')}
      renderActions={(route) => <SaveRouteButton routeId={route.id} />}
    >
      {(route) => <RouteDetailContent route={route} />}
    </DetailLayout>
  );
}
