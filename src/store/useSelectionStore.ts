import { create } from 'zustand';

import { MAX_SELECTED_VIBES } from '@/shared/constants';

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
 * The user's search criteria. Kept in memory only, on purpose: they last while the app is
 * open, and every start (a page reload included) begins with a clean search.
 */
export const useSelectionStore = create<SelectionState>()((set, get) => ({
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
        areas === undefined || areas.length === 0 ? rest : { ...rest, areas: [...new Set(areas)] },
    });
  },
  resetSelection: () => set(INITIAL_SELECTION),
}));
