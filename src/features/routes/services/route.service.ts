import { repository } from '@/data';

import type { Route } from '@/data';

export const routeService = {
  getRoutes: (): Promise<Route[]> => repository.getRoutes(),
  getRouteById: (routeId: string): Promise<Route | null> => repository.getRouteById(routeId),
  getRoutesByCity: (cityId: string): Promise<Route[]> => repository.getRoutesByCity(cityId),
};
