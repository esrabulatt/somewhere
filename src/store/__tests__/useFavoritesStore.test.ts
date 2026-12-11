import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, renderHook } from '@testing-library/react-native';

import { STORAGE_KEYS } from '@/shared/constants';
import { useFavoritesStore, useFavoriteToggle } from '@/store';

async function rehydrateFrom(state: unknown): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify({ state, version: 0 }));
  await useFavoritesStore.persist.rehydrate();
}

beforeEach(async () => {
  await AsyncStorage.clear();
  useFavoritesStore.getState().clearFavorites();
});

describe('useFavoritesStore', () => {
  it('saves newest first and removes on a second toggle', () => {
    const { toggleFavorite } = useFavoritesStore.getState();
    expect(toggleFavorite('city', 'kas')).toBe(true);
    expect(toggleFavorite('city', 'bodrum')).toBe(true);
    expect(useFavoritesStore.getState().ids.city).toEqual(['bodrum', 'kas']);
    expect(toggleFavorite('city', 'kas')).toBe(false);
    expect(useFavoritesStore.getState().ids.city).toEqual(['bodrum']);
  });

  it('keeps kinds apart', () => {
    useFavoritesStore.getState().toggleFavorite('route', 'kas-slow-coast');
    expect(useFavoritesStore.getState().ids).toEqual({
      city: [],
      route: ['kas-slow-coast'],
      experience: [],
    });
  });

  it('restores valid saved data and ignores a corrupted one', async () => {
    await rehydrateFrom({ ids: { city: ['kas'], route: [], experience: [] } });
    expect(useFavoritesStore.getState().ids.city).toEqual(['kas']);

    useFavoritesStore.getState().clearFavorites();
    await rehydrateFrom({ ids: { city: 'kas' } });
    expect(useFavoritesStore.getState().ids.city).toEqual([]);
  });

  it('binds a toggle to one item', async () => {
    const { result } = await renderHook(() => useFavoriteToggle('city', 'kas'));
    expect(result.current[0]).toBe(false);
    await act(() => result.current[1]());
    expect(result.current[0]).toBe(true);
  });
});
