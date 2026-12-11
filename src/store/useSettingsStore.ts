import { useSyncExternalStore } from 'react';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/shared/constants';

import { zustandStorage } from './storage';

import type { Language } from '@/shared/constants';
import type { ThemePreference } from '@/theme';

type SettingsState = {
  themePreference: ThemePreference;
  /** null = follow the device language. */
  language: Language | null;
  hasSeenOnboarding: boolean;
  setThemePreference: (preference: ThemePreference) => void;
  setLanguage: (language: Language | null) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themePreference: 'system',
      language: null,
      hasSeenOnboarding: false,
      setThemePreference: (themePreference) => set({ themePreference }),
      setLanguage: (language) => set({ language }),
      completeOnboarding: () => set({ hasSeenOnboarding: true }),
      resetOnboarding: () => set({ hasSeenOnboarding: false }),
    }),
    {
      name: STORAGE_KEYS.settings,
      storage: zustandStorage,
      partialize: ({ themePreference, language, hasSeenOnboarding }) => ({
        themePreference,
        language,
        hasSeenOnboarding,
      }),
    },
  ),
);

function subscribeToHydration(onChange: () => void): () => void {
  return useSettingsStore.persist.onFinishHydration(onChange);
}

function getHydrated(): boolean {
  return useSettingsStore.persist.hasHydrated();
}

/** True once persisted settings have been read from storage. */
export function useSettingsHydrated(): boolean {
  return useSyncExternalStore(subscribeToHydration, getHydrated, getHydrated);
}
