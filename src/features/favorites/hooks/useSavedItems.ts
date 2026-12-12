import { useCallback, useMemo } from 'react';

import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useCities } from '@/features/cities';
import { useExperiences } from '@/features/experiences';
import { useRoutes } from '@/features/routes';
import { useContentTranslation } from '@/lib';
import { useFormatDuration } from '@/shared/hooks';
import { useFavoritesStore } from '@/store';

import type { SavedItem, SavedItems } from '../components/SavedList';
import type { City, Experience, Route } from '@/data';
import type { QueryViewSource } from '@/shared/ui';

type Catalogue = { cities: City[]; routes: Route[]; experiences: Experience[] };

/** Looks up each saved id, newest first; ids no longer in the catalogue are skipped. */
function pick<T extends { id: string }>(records: T[], ids: readonly string[]): T[] {
  const byId = new Map(records.map((record) => [record.id, record]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}

function useSavedItemBuilder() {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const formatDuration = useFormatDuration();
  return useCallback(
    (catalogue: Catalogue, ids: Record<SavedItem['kind'], readonly string[]>): SavedItems => {
      const cityNames = new Map(catalogue.cities.map((city) => [city.id, city.name]));
      const withCity = (cityId: string, detail: string) =>
        `${cityNames.get(cityId) ?? cityId} · ${detail}`;
      return {
        city: pick(catalogue.cities, ids.city).map((city) => ({
          kind: 'city' as const,
          id: city.id,
          title: city.name,
          subtitle: `${city.region}, ${tc(countryContentKey(city.countryCode))}`,
        })),
        route: pick(catalogue.routes, ids.route).map((route) => ({
          kind: 'route' as const,
          id: route.id,
          title: tc(route.titleKey),
          subtitle: withCity(route.cityId, t('city.routeDays', { days: route.durationDays })),
        })),
        experience: pick(catalogue.experiences, ids.experience).map((item) => ({
          kind: 'experience' as const,
          id: item.id,
          title: tc(item.titleKey),
          subtitle: withCity(item.cityId, formatDuration(item.durationMinutes)),
        })),
      };
    },
    [formatDuration, t, tc],
  );
}

/** Every saved city, route and experience, resolved against the catalogue. */
export function useSavedItems(): QueryViewSource<SavedItems> {
  const ids = useFavoritesStore((state) => state.ids);
  const cities = useCities();
  const routes = useRoutes();
  const experiences = useExperiences();
  const build = useSavedItemBuilder();
  const queries = [cities, routes, experiences];

  const data = useMemo(() => {
    if (!cities.data || !routes.data || !experiences.data) {
      return undefined;
    }
    return build({ cities: cities.data, routes: routes.data, experiences: experiences.data }, ids);
  }, [build, cities.data, routes.data, experiences.data, ids]);

  return {
    data,
    isError: queries.some((query) => query.isError),
    refetch: () => Promise.all(queries.map((query) => query.refetch())),
  };
}
