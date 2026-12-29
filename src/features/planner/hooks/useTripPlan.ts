import { tripDays } from '@/features/recommendations';
import { useCityRoutes } from '@/features/routes';
import { selectDraft, useJourneyStore, useSelectionStore } from '@/store';

import {
  addableStops,
  availableTransports,
  budgetFit,
  buildItinerary,
  calculateTripCost,
  packingItems,
  packingSeason,
  removedStops,
  resolveTripOptions,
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
  const budget = useSelectionStore((state) => state.filters.budgetAmount);
  const draft = useJourneyStore((state) => selectDraft(state, city.id));
  const isActive = useJourneyStore((state) => state.activeCityId === city.id);
  const routesQuery = useCityRoutes(city.id);
  const routes = routesQuery.data ?? [];
  const route = routes.find((item) => item.id === draft.routeId) ?? routes[0];
  const otherRoutes = routes.filter((item) => item !== route);
  const itinerary = route === undefined ? [] : buildItinerary(route, draft, otherRoutes);
  const addable = route === undefined ? [] : addableStops(route, otherRoutes, itinerary);
  const editorFor = usePlanEditor(city.id, route?.id, addable);
  const options = resolveTripOptions(city, preferences, draft.options);
  const cost = calculateTripCost(city, options, tripDays(city, preferences));
  const season = packingSeason(city, preferences.season, new Date());
  return {
    isActive,
    options,
    transports: availableTransports(city),
    cost,
    budget,
    fit: cost === null ? budgetFit(0, undefined) : budgetFit(cost.perPerson, budget),
    routes,
    route,
    isRouteLoading: routesQuery.isPending,
    itinerary,
    editorFor,
    removed: route === undefined ? [] : removedStops(route, draft.removedStopIds),
    season,
    packing: packingItems(city, season),
    packedItemIds: draft.packedItemIds,
  };
}

export type TripPlan = ReturnType<typeof useTripPlan>;
