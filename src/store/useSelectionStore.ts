import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { recommendationRequestSchema } from '@/data/schemas';
import { HOME_VIBE_IDS, MAX_SELECTED_VIBES, STORAGE_KEYS } from '@/shared/constants';

import { zustandStorage } from './storage';

import type { DestinationArea, TravelPreferences, TripFilters, VibeId } from '@/data/schemas';

/** What `toggleVibe` did, so the UI can react (e.g. shake the card on `limitReached`). */
export type ToggleVibeResult = 'added' | 'removed' | 'limitReached';

type SelectionState = {
  /** In picking order: index 0 is the most important vibe. */
  selectedVibes: VibeId[];
  preferences: TravelPreferences;
  /** Budget and destination areas, chosen in the step after the vibes. */
  filters: TripFilters;
  toggleVibe: (vibeId: VibeId) => ToggleVibeResult;
  clearVibes: () => void;
  setPreferences: (preferences: TravelPreferences) => void;
  clearPreferences: () => void;
  /** `undefined` removes the budget limit. */
  setBudgetAmount: (amount: number | undefined) => void;
  /** Empty or `undefined` removes the area limit. */
  setAreas: (areas: readonly DestinationArea[] | undefined) => void;
  resetSelection: () => void;
};

const INITIAL_SELECTION = { selectedVibes: [], preferences: {}, filters: {} } satisfies Pick<
  SelectionState,
  'selectedVibes' | 'preferences' | 'filters'
>;

/**
 * The user's search criteria. Persisted so that coming back to the app (or to the
 * results) never loses what they picked. Stored data is validated on rehydrate; anything
 * that no longer matches the schema is dropped instead of reaching the UI.
 */
export const useSelectionStore = create<SelectionState>()(
  persist(
    (set, get) => ({
      ...INITIAL_SELECTION,
      toggleVibe: (vibeId) => {
        const { selectedVibes } = get();
        if (selectedVibes.includes(vibeId)) {
          set({ selectedVibes: selectedVibes.filter((id) => id !== vibeId) });
          return 'removed';
        }
        if (selectedVibes.length >= MAX_SELECTED_VIBES) {
          return 'limitReached';
        }
        set({ selectedVibes: [...selectedVibes, vibeId] });
        return 'added';
      },
      clearVibes: () => set({ selectedVibes: [] }),
      setPreferences: (preferences) => set({ preferences }),
      clearPreferences: () => set({ preferences: {} }),
      setBudgetAmount: (amount) => {
        const { budgetAmount: _previous, ...rest } = get().filters;
        set({ filters: amount === undefined ? rest : { ...rest, budgetAmount: amount } });
      },
      setAreas: (areas) => {
        const { areas: _previous, ...rest } = get().filters;
        set({
          filters:
            areas === undefined || areas.length === 0
              ? rest
              : { ...rest, areas: [...new Set(areas)] },
        });
      },
      resetSelection: () => set(INITIAL_SELECTION),
    }),
    {
      name: STORAGE_KEYS.selection,
      storage: zustandStorage,
      partialize: ({ selectedVibes, preferences, filters }) => ({
        selectedVibes,
        preferences,
        filters,
      }),
      merge: (persisted, current) => {
        const parsed = recommendationRequestSchema.safeParse(persisted);
        if (!parsed.success) {
          return current;
        }
        const { selectedVibes, preferences, filters = {} } = parsed.data;
        return {
          ...current,
          // A pick the home screen no longer offers could never be seen or removed there.
          selectedVibes: [...new Set(selectedVibes)]
            .filter((id) => HOME_VIBE_IDS.includes(id))
            .slice(0, MAX_SELECTED_VIBES),
          preferences,
          filters,
        };
      },
    },
  ),
);
