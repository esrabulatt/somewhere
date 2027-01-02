import { tripDays } from '@/features/recommendations';
import { useCityRoutes } from '@/features/routes';
import { selectDraft, useJourneyStore, useSelectionStore } from '@/store';

import {
  addableStops,
  buildItinerary,
  buildTripDays,
  packingItems,
  packingSeason,
  removedStops,
} from '../engine';
import { usePlanEditor } from './usePlanEditor';

import type { City } from '@/data';

/**
 * Everything the planner shows for a city, worked out from the user's search and the
 * changes they made on the city's page. The plan is the same on the city page and on the
 * "My Journey" tab, since both read it from the journey store.
 */
export function useTripPlan(city: City) {
  const preferences = useSelectionStore((state) => state.preferences);
  const draft = useJourneyStore((state) => selectDraft(state, city.id));
  const isActive = useJourneyStore((state) => state.activeCityId === city.id);
  const routesQuery = useCityRoutes(city.id);
  const routes = routesQuery.data ?? [];
  const route = routes.find((item) => item.id === draft.routeId) ?? routes[0];
  const otherRoutes = routes.filter((item) => item !== route);
  const length = tripDays(city, preferences);
  const days = route === undefined ? [] : buildTripDays(route, otherRoutes, length, draft.dayOrder);
  const itinerary = buildItinerary(days, draft, routes);
  const addable = addableStops(days, routes, itinerary);
  const editorFor = usePlanEditor(city.id, route?.id, addable);
  const season = packingSeason(city, preferences.season, new Date());
  return {
    isActive,
    routes,
    route,
    isRouteLoading: routesQuery.isPending,
    itinerary,
    /** Whether days of other routes or free days follow the chosen route. */
    isExtended: route !== undefined && days.length > route.days.length,
    editorFor,
    removed: removedStops(days, draft.removedStopIds),
    season,
    packing: packingItems(city, season),
    packedItemIds: draft.packedItemIds,
    startDate: draft.startDate,
  };
}

export type TripPlan = ReturnType<typeof useTripPlan>;
