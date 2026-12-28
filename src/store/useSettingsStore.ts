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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      themePreference: 'dark',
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
      version: 1,
      // Version 0 followed the system by default; the app is dark unless the user says otherwise.
      migrate: (persisted, version) =>
        version === 0 && isRecord(persisted) && persisted.themePreference === 'system'
          ? { ...persisted, themePreference: 'dark' }
          : persisted,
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
