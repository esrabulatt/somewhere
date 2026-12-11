import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useCityRoutes } from '@/features/routes';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { ListRow, ListSkeleton, QueryView, Section } from '@/shared/ui';

const ROW_HEIGHT = 72;

export function CityRoutes({ cityId }: { cityId: string }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const query = useCityRoutes(cityId);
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
              subtitle={t('city.routeDays', { days: route.durationDays })}
              onPress={() => router.push(ROUTES.route(route.id))}
              testID={`city-route-${route.id}`}
            />
          ))
        }
      </QueryView>
    </Section>
  );
}
