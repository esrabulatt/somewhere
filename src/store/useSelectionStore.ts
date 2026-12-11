import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { recommendationRequestSchema } from '@/data/schemas';
import { MAX_SELECTED_VIBES, STORAGE_KEYS } from '@/shared/constants';

import { zustandStorage } from './storage';

import type { TravelPreferences, VibeId } from '@/data/schemas';

/** What `toggleVibe` did, so the UI can react (e.g. shake the card on `limitReached`). */
export type ToggleVibeResult = 'added' | 'removed' | 'limitReached';

type SelectionState = {
  /** In picking order: index 0 is the most important vibe. */
  selectedVibes: VibeId[];
  preferences: TravelPreferences;
  toggleVibe: (vibeId: VibeId) => ToggleVibeResult;
  clearVibes: () => void;
  setPreferences: (preferences: TravelPreferences) => void;
  clearPreferences: () => void;
  resetSelection: () => void;
};

const INITIAL_SELECTION = { selectedVibes: [], preferences: {} } satisfies Pick<
  SelectionState,
  'selectedVibes' | 'preferences'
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
      resetSelection: () => set(INITIAL_SELECTION),
    }),
    {
      name: STORAGE_KEYS.selection,
      storage: zustandStorage,
      partialize: ({ selectedVibes, preferences }) => ({ selectedVibes, preferences }),
      merge: (persisted, current) => {
        const parsed = recommendationRequestSchema.safeParse(persisted);
        if (!parsed.success) {
          return current;
        }
        const { selectedVibes, preferences } = parsed.data;
        return {
          ...current,
          selectedVibes: [...new Set(selectedVibes)].slice(0, MAX_SELECTED_VIBES),
          preferences,
        };
      },
    },
  ),
);
