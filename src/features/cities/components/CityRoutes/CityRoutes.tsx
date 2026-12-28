import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useCityRoutes } from '@/features/routes';
import { useVibes } from '@/features/vibes';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { ListRow, ListSkeleton, QueryView, Section } from '@/shared/ui';

import type { Route } from '@/data';

const ROW_HEIGHT = 72;

export function CityRoutes({ cityId }: { cityId: string }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const query = useCityRoutes(cityId);
  const { data: vibes } = useVibes();
  /** How long the route takes and its mood, so routes of the same length can be told apart. */
  const describe = (route: Route) => {
    const days = t('city.routeDays', { days: route.durationDays });
    const mood = vibes?.find((vibe) => vibe.id === route.primaryVibe);
    return mood === undefined ? days : `${days} · ${tc(mood.titleKey)}`;
  };
  return (
    <Section title={t('city.sections.routes')}>
      <QueryView
        query={query}
        isEmpty={(routes) => routes.length === 0}
        loading={<ListSkeleton count={1} itemHeight={ROW_HEIGHT} />}
        empty={null}
      >
        {(routes) =>
          routes.map((route) => (
            <ListRow
              key={route.id}
              icon="map-outline"
              title={tc(route.titleKey)}
              subtitle={describe(route)}
              onPress={() => router.push(ROUTES.route(route.id))}
              testID={`city-route-${route.id}`}
            />
          ))
        }
      </QueryView>
    </Section>
  );
}
