import { z } from 'zod';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { idSchema } from '@/data/schemas';
import { STORAGE_KEYS } from '@/shared/constants';

import { zustandStorage } from './storage';

type JourneyState = {
  /** The route shown on the "My Journey" tab, or null before the user picks one. */
  routeId: string | null;
  setJourneyRoute: (routeId: string) => void;
  clearJourney: () => void;
};

const persistedSchema = z.object({ routeId: idSchema.nullable() });

export const useJourneyStore = create<JourneyState>()(
  persist(
    (set) => ({
      routeId: null,
      setJourneyRoute: (routeId) => set({ routeId }),
      clearJourney: () => set({ routeId: null }),
    }),
    {
      name: STORAGE_KEYS.journey,
      storage: zustandStorage,
      partialize: ({ routeId }) => ({ routeId }),
      merge: (persisted, current) => {
        const parsed = persistedSchema.safeParse(persisted);
        return parsed.success ? { ...current, routeId: parsed.data.routeId } : current;
      },
    },
  ),
);
