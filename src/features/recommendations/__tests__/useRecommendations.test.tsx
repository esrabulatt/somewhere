import { act, renderHook, waitFor } from '@testing-library/react-native';

import { useHasVibeSelection, useRecommendations } from '@/features/recommendations';
import { useSelectionStore } from '@/store';
import { createQueryWrapper } from '@/test';

const initialState = useSelectionStore.getState();

beforeEach(() => {
  useSelectionStore.setState(initialState, true);
});

describe('useRecommendations', () => {
  it('stays idle until a vibe is picked', async () => {
    const { result } = await renderHook(
      () => ({ query: useRecommendations(), hasSelection: useHasVibeSelection() }),
      { wrapper: createQueryWrapper() },
    );
    expect(result.current.hasSelection).toBe(false);
    expect(result.current.query.fetchStatus).toBe('idle');
    expect(result.current.query.data).toBeUndefined();
  });

  it('ranks cities for the stored selection and refetches when it changes', async () => {
    useSelectionStore.getState().toggleVibe('culture');
    const { result } = await renderHook(() => useRecommendations(), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.[0]?.city.id).toBe('mardin');

    await act(() => {
      useSelectionStore.getState().clearVibes();
      useSelectionStore.getState().toggleVibe('sea');
    });
    await waitFor(() => expect(result.current.data?.[0]?.city.id).toBe('kas'));
  });

  it('applies stored preferences', async () => {
    useSelectionStore.getState().toggleVibe('sea');
    useSelectionStore.getState().setPreferences({ season: 'summer' });
    const { result } = await renderHook(() => useRecommendations(), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.every((r) => r.preferenceScore !== null)).toBe(true);
  });
});
