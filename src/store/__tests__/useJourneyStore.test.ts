import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/shared/constants';
import { EMPTY_TRIP_DRAFT, selectDraft, useJourneyStore } from '@/store';

async function rehydrateFrom(state: unknown): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.journey, JSON.stringify({ state, version: 0 }));
  await useJourneyStore.persist.rehydrate();
}

const draft = (cityId: string) => selectDraft(useJourneyStore.getState(), cityId);

beforeEach(async () => {
  await AsyncStorage.clear();
  useJourneyStore.setState({ activeCityId: null, drafts: {} });
});

describe('useJourneyStore', () => {
  it('starts with an empty plan for every city', () => {
    expect(draft('kas')).toEqual(EMPTY_TRIP_DRAFT);
  });

  it('keeps only the options the user changed', () => {
    useJourneyStore.getState().setOption('kas', 'travelers', 3);
    useJourneyStore.getState().setOption('kas', 'stay', 'luxury');
    expect(draft('kas').options).toEqual({ travelers: 3, stay: 'luxury' });
    expect(draft('bodrum')).toEqual(EMPTY_TRIP_DRAFT);
  });

  it('takes stops out and puts them back, and resets them with a new route', () => {
    const { toggleStop, setRoute } = useJourneyStore.getState();
    toggleStop('kapadokya', 'kapadokya-sunrise', 'd1-s2');
    toggleStop('kapadokya', 'kapadokya-sunrise', 'd2-s1');
    toggleStop('kapadokya', 'kapadokya-sunrise', 'd1-s2');
    expect(draft('kapadokya')).toMatchObject({
      routeId: 'kapadokya-sunrise',
      removedStopIds: ['d2-s1'],
    });

    setRoute('kapadokya', 'kapadokya-sunrise');
    expect(draft('kapadokya').removedStopIds).toEqual(['d2-s1']);
    setRoute('kapadokya', 'kapadokya-valleys');
    expect(draft('kapadokya')).toMatchObject({ routeId: 'kapadokya-valleys', removedStopIds: [] });

    toggleStop('kapadokya', 'kapadokya-sunrise', 'd1-s1');
    expect(draft('kapadokya')).toMatchObject({
      routeId: 'kapadokya-sunrise',
      removedStopIds: ['d1-s1'],
    });
  });

  it('keeps the stops taken out when the same route becomes the journey', () => {
    useJourneyStore.getState().toggleStop('kapadokya', 'kapadokya-sunrise', 'd1-s1');
    useJourneyStore.getState().startJourney('kapadokya', 'kapadokya-sunrise');
    expect(draft('kapadokya').removedStopIds).toEqual(['d1-s1']);
  });

  it('keeps the order of a day until another route is followed', () => {
    const { setDayOrder, toggleStop, setRoute } = useJourneyStore.getState();
    setDayOrder('kas', 'kas-coast', 1, ['d1-s2', 'other/d1-s1', 'd1-s1']);
    toggleStop('kas', 'kas-coast', 'd1-s2');
    expect(draft('kas')).toMatchObject({
      routeId: 'kas-coast',
      removedStopIds: ['d1-s2'],
      dayOrder: { 1: ['d1-s2', 'other/d1-s1', 'd1-s1'] },
    });
    setRoute('kas', 'other');
    expect(draft('kas')).toMatchObject({ removedStopIds: [], dayOrder: {} });
  });

  it('restores a plan saved before days could be reordered', async () => {
    const { dayOrder: _dayOrder, ...old } = EMPTY_TRIP_DRAFT;
    await rehydrateFrom({ activeCityId: 'kas', drafts: { kas: { ...old, routeId: 'kas-coast' } } });
    expect(draft('kas')).toEqual({ ...EMPTY_TRIP_DRAFT, routeId: 'kas-coast' });
  });

  it('ticks packing items', () => {
    useJourneyStore.getState().togglePacked('kas', 'sunscreen');
    expect(draft('kas').packedItemIds).toEqual(['sunscreen']);
    useJourneyStore.getState().togglePacked('kas', 'sunscreen');
    expect(draft('kas').packedItemIds).toEqual([]);
  });

  it('makes a city the journey, optionally following a route, and clears it', () => {
    useJourneyStore.getState().startJourney('kapadokya', 'kapadokya-valleys');
    expect(useJourneyStore.getState().activeCityId).toBe('kapadokya');
    expect(draft('kapadokya').routeId).toBe('kapadokya-valleys');

    useJourneyStore.getState().clearJourney();
    expect(useJourneyStore.getState().activeCityId).toBeNull();
    expect(draft('kapadokya').routeId).toBe('kapadokya-valleys');
  });

  it('restores a valid plan and ignores a broken one', async () => {
    await rehydrateFrom({
      activeCityId: 'kas',
      drafts: { kas: { ...EMPTY_TRIP_DRAFT, options: { travelers: 2 } } },
    });
    expect(useJourneyStore.getState().activeCityId).toBe('kas');
    expect(draft('kas').options).toEqual({ travelers: 2 });

    useJourneyStore.setState({ activeCityId: null, drafts: {} });
    await rehydrateFrom({ activeCityId: 'kas', drafts: { kas: { options: { travelers: 9 } } } });
    expect(useJourneyStore.getState().activeCityId).toBeNull();
  });

  it('keeps a stop of another route that was taken out', async () => {
    const removedStopIds = ['kas-other/d1-s1'];
    useJourneyStore.getState().toggleStop('kas', 'kas-coast', 'kas-other/d1-s1');
    await rehydrateFrom({ activeCityId: null, drafts: { kas: draft('kas') } });
    expect(draft('kas')).toMatchObject({ removedStopIds });
  });
});
