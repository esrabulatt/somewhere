import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/shared/constants';
import { useJourneyStore } from '@/store';

async function rehydrateFrom(state: unknown): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.journey, JSON.stringify({ state, version: 0 }));
  await useJourneyStore.persist.rehydrate();
}

beforeEach(async () => {
  await AsyncStorage.clear();
  useJourneyStore.getState().clearJourney();
});

describe('useJourneyStore', () => {
  it('sets and clears the journey route', () => {
    useJourneyStore.getState().setJourneyRoute('kas-slow-coast');
    expect(useJourneyStore.getState().routeId).toBe('kas-slow-coast');
    useJourneyStore.getState().clearJourney();
    expect(useJourneyStore.getState().routeId).toBeNull();
  });

  it('restores a valid route id and ignores an invalid one', async () => {
    await rehydrateFrom({ routeId: 'kas-slow-coast' });
    expect(useJourneyStore.getState().routeId).toBe('kas-slow-coast');

    useJourneyStore.getState().clearJourney();
    await rehydrateFrom({ routeId: 'Not An Id' });
    expect(useJourneyStore.getState().routeId).toBeNull();
  });
});
