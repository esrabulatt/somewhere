import { z } from 'zod';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { idSchema } from '@/data/schemas';
import { STORAGE_KEYS } from '@/shared/constants';

import { zustandStorage } from './storage';

const tripDraftSchema = z.object({
  /** The route the day plan follows; null means the city's first route. */
  routeId: idSchema.nullable(),
  /**
   * Stops taken out of the plan that follows `routeId`, which is set once any is. A stop of
   * another route, on a later day of a longer trip, is kept as `route/stop`.
   */
  removedStopIds: z.array(z.string()),
  /** Stops in the user's order, per day number, for days they reordered or added to. */
  dayOrder: z.record(z.string(), z.array(z.string())).default({}),
  /** Packing list items ticked off. */
  packedItemIds: z.array(idSchema),
  /** First day of the trip, `2027-03-14`; null until the user picks one. */
  startDate: z.iso.date().nullable().default(null),
});

export type TripDraft = z.infer<typeof tripDraftSchema>;

export const EMPTY_TRIP_DRAFT: TripDraft = {
  routeId: null,
  removedStopIds: [],
  dayOrder: {},
  packedItemIds: [],
  startDate: null,
};

type JourneyState = {
  /** The city whose plan the "My Journey" tab shows, or null before the user adds one. */
  activeCityId: string | null;
  /** Each city's plan as the user shaped it on its page, kept even when not active. */
  drafts: Record<string, TripDraft>;
  /** Switching route clears the changes made to the previous one. */
  setRoute: (cityId: string, routeId: string) => void;
  /** `routeId` is the route on screen, so the removed stops are always tied to it. */
  toggleStop: (cityId: string, routeId: string, stopId: string) => void;
  setDayOrder: (
    cityId: string,
    routeId: string,
    dayNumber: number,
    order: readonly string[],
  ) => void;
  togglePacked: (cityId: string, itemId: string) => void;
  setStartDate: (cityId: string, startDate: string | null) => void;
  /** Makes the city's plan the journey; with `routeId`, it also follows that route. */
  startJourney: (cityId: string, routeId?: string) => void;
  clearJourney: () => void;
};

const persistedSchema = z.object({
  activeCityId: idSchema.nullable(),
  drafts: z.record(idSchema, tripDraftSchema),
});

/** Following another route drops the changes made to the previous one. */
function followRoute(draft: TripDraft, routeId: string): Partial<TripDraft> {
  return draft.routeId === routeId ? {} : { routeId, removedStopIds: [], dayOrder: {} };
}

function toggled(values: readonly string[], value: string): string[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

/** Reads a city's plan, empty when the user has not touched it. */
export function selectDraft(state: Pick<JourneyState, 'drafts'>, cityId: string): TripDraft {
  return state.drafts[cityId] ?? EMPTY_TRIP_DRAFT;
}

/**
 * Trip plans per city and which one is the user's journey. Persisted and validated on
 * rehydrate, like the other stores.
 */
export const useJourneyStore = create<JourneyState>()(
  persist(
    (set) => {
      const update = (cityId: string, change: (draft: TripDraft) => Partial<TripDraft>) =>
        set((state) => {
          const draft = selectDraft(state, cityId);
          return { drafts: { ...state.drafts, [cityId]: { ...draft, ...change(draft) } } };
        });
      return {
        activeCityId: null,
        drafts: {},
        setRoute: (cityId, routeId) => update(cityId, (draft) => followRoute(draft, routeId)),
        toggleStop: (cityId, routeId, stopId) =>
          update(cityId, (draft) => {
            const current = { ...draft, ...followRoute(draft, routeId) };
            return { ...current, removedStopIds: toggled(current.removedStopIds, stopId) };
          }),
        setDayOrder: (cityId, routeId, dayNumber, order) =>
          update(cityId, (draft) => {
            const current = { ...draft, ...followRoute(draft, routeId) };
            return { ...current, dayOrder: { ...current.dayOrder, [dayNumber]: [...order] } };
          }),
        togglePacked: (cityId, itemId) =>
          update(cityId, (draft) => ({ packedItemIds: toggled(draft.packedItemIds, itemId) })),
        setStartDate: (cityId, startDate) => update(cityId, () => ({ startDate })),
        startJourney: (cityId, routeId) => {
          if (routeId !== undefined) {
            update(cityId, (draft) => followRoute(draft, routeId));
          }
          set({ activeCityId: cityId });
        },
        clearJourney: () => set({ activeCityId: null }),
      };
    },
    {
      name: STORAGE_KEYS.journey,
      storage: zustandStorage,
      partialize: ({ activeCityId, drafts }) => ({ activeCityId, drafts }),
      merge: (persisted, current) => {
        const parsed = persistedSchema.safeParse(persisted);
        return parsed.success ? { ...current, ...parsed.data } : current;
      },
    },
  ),
);
