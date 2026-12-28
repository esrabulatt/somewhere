import AsyncStorage from '@react-native-async-storage/async-storage';

import { MAX_SELECTED_VIBES } from '@/shared/constants';
import { useSelectionStore } from '@/store';

const initialState = useSelectionStore.getState();
const actions = () => useSelectionStore.getState();

beforeEach(async () => {
  useSelectionStore.setState(initialState, true);
  await AsyncStorage.clear();
});

describe('useSelectionStore: vibes', () => {
  it('starts empty', () => {
    expect(actions().selectedVibes).toEqual([]);
    expect(actions().preferences).toEqual({});
  });

  it('adds vibes in picking order and removes them again', () => {
    expect(actions().toggleVibe('culture')).toBe('added');
    expect(actions().toggleVibe('sea')).toBe('added');
    expect(actions().selectedVibes).toEqual(['culture', 'sea']);
    expect(actions().toggleVibe('culture')).toBe('removed');
    expect(actions().selectedVibes).toEqual(['sea']);
  });

  it(`refuses a pick beyond ${MAX_SELECTED_VIBES} without changing the selection`, () => {
    ['sea', 'food', 'culture'].forEach((id) => actions().toggleVibe(id));
    expect(actions().toggleVibe('nature')).toBe('limitReached');
    expect(actions().selectedVibes).toEqual(['sea', 'food', 'culture']);
  });

  it('keeps the order of the remaining picks after removing the middle one', () => {
    ['sea', 'food', 'culture'].forEach((id) => actions().toggleVibe(id));
    actions().toggleVibe('food');
    actions().toggleVibe('nature');
    expect(actions().selectedVibes).toEqual(['sea', 'culture', 'nature']);
  });

  it('clears vibes', () => {
    actions().toggleVibe('sea');
    actions().clearVibes();
    expect(actions().selectedVibes).toEqual([]);
  });
});

describe('useSelectionStore: preferences', () => {
  it('sets, clears and resets', () => {
    actions().toggleVibe('sea');
    actions().setPreferences({ season: 'summer', durationDays: 3 });
    expect(actions().preferences).toEqual({ season: 'summer', durationDays: 3 });
    actions().clearPreferences();
    expect(actions().preferences).toEqual({});
    expect(actions().selectedVibes).toEqual(['sea']);

    actions().setPreferences({ season: 'summer' });
    actions().resetSelection();
    expect(actions().selectedVibes).toEqual([]);
    expect(actions().preferences).toEqual({});
  });
});

describe('useSelectionStore: a clean start', () => {
  it('saves nothing, so the next start begins with an empty search', async () => {
    actions().toggleVibe('sea');
    actions().setPreferences({ travelers: 'couple' });
    actions().setBudgetAmount(20000);
    expect(await AsyncStorage.getAllKeys()).toEqual([]);
  });
});

describe('useSelectionStore: trip filters', () => {
  it('sets and clears the budget', () => {
    actions().setBudgetAmount(20000);
    expect(actions().filters).toEqual({ budgetAmount: 20000 });
    actions().setBudgetAmount(undefined);
    expect(actions().filters).toEqual({});
  });

  it('sets areas without repeats and drops an empty list', () => {
    actions().setAreas(['balkans', 'europe', 'balkans']);
    expect(actions().filters.areas).toEqual(['balkans', 'europe']);
    actions().setAreas([]);
    expect(actions().filters).toEqual({});
    actions().setAreas(['domestic']);
    actions().setAreas(undefined);
    expect(actions().filters).toEqual({});
  });

  it('clears filters with the rest of the selection', () => {
    actions().setBudgetAmount(20000);
    actions().resetSelection();
    expect(actions().filters).toEqual({});
  });
});
