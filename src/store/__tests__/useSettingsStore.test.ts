import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, renderHook } from '@testing-library/react-native';

import { STORAGE_KEYS } from '@/shared/constants';
import { useSettingsHydrated, useSettingsStore } from '@/store';

const initialState = useSettingsStore.getState();

beforeEach(async () => {
  useSettingsStore.setState(initialState, true);
  await AsyncStorage.clear();
});

describe('useSettingsStore', () => {
  it('starts dark, with the device language and onboarding not seen', () => {
    const state = useSettingsStore.getState();
    expect(state.themePreference).toBe('dark');
    expect(state.language).toBeNull();
    expect(state.hasSeenOnboarding).toBe(false);
  });

  it('updates theme and language', () => {
    useSettingsStore.getState().setThemePreference('dark');
    useSettingsStore.getState().setLanguage('en');
    expect(useSettingsStore.getState().themePreference).toBe('dark');
    expect(useSettingsStore.getState().language).toBe('en');
  });

  it('completes and resets onboarding', () => {
    useSettingsStore.getState().completeOnboarding();
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(true);
    useSettingsStore.getState().resetOnboarding();
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(false);
  });

  it('persists only the data fields to AsyncStorage', async () => {
    useSettingsStore.getState().setLanguage('en');
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.settings);
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw ?? '{}')).toEqual({
      state: { themePreference: 'dark', language: 'en', hasSeenOnboarding: false },
      version: 1,
    });
  });

  it('restores persisted values on rehydrate', async () => {
    await AsyncStorage.setItem(
      STORAGE_KEYS.settings,
      JSON.stringify({
        state: { themePreference: 'light', language: 'tr', hasSeenOnboarding: true },
        version: 0,
      }),
    );
    await useSettingsStore.persist.rehydrate();
    expect(useSettingsStore.getState().themePreference).toBe('light');
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(true);
  });
});

describe('settings saved before the app was dark by default', () => {
  it.each([
    ['system', 'dark'],
    ['light', 'light'],
  ])('turns a saved "%s" theme into "%s" and keeps the rest', async (saved, expected) => {
    await AsyncStorage.setItem(
      STORAGE_KEYS.settings,
      JSON.stringify({
        state: { themePreference: saved, language: 'en', hasSeenOnboarding: true },
        version: 0,
      }),
    );
    await useSettingsStore.persist.rehydrate();
    expect(useSettingsStore.getState()).toMatchObject({
      themePreference: expected,
      language: 'en',
      hasSeenOnboarding: true,
    });
  });
});

describe('useSettingsHydrated', () => {
  it('reports hydration and updates when it finishes again', async () => {
    const { result } = await renderHook(() => useSettingsHydrated());
    expect(result.current).toBe(true);
    await act(async () => {
      await useSettingsStore.persist.rehydrate();
    });
    expect(result.current).toBe(true);
  });
});
