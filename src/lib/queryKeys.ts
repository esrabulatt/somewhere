/**
 * Every React Query key in the app. Keys are hierarchical so that, for example,
 * invalidating `queryKeys.cities.all` also clears every city detail.
 */
export const queryKeys = {
  vibes: {
    all: ['vibes'] as const,
  },
  cities: {
    all: ['cities'] as const,
    list: () => ['cities', 'list'] as const,
    detail: (cityId: string) => ['cities', 'detail', cityId] as const,
  },
  routes: {
    all: ['routes'] as const,
    detail: (routeId: string) => ['routes', 'detail', routeId] as const,
    byCity: (cityId: string) => ['routes', 'byCity', cityId] as const,
  },
  experiences: {
    all: ['experiences'] as const,
    detail: (experienceId: string) => ['experiences', 'detail', experienceId] as const,
    byCity: (cityId: string) => ['experiences', 'byCity', cityId] as const,
  },
};
