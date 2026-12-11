import { renderHook, waitFor } from '@testing-library/react-native';

import { useCities, useCity } from '@/features/cities';
import { createQueryWrapper } from '@/test';

describe('useCities', () => {
  it('loads every city', async () => {
    const { result } = await renderHook(() => useCities(), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.length).toBeGreaterThanOrEqual(12);
  });
});

describe('useCity', () => {
  it('loads a city by id', async () => {
    const { result } = await renderHook(() => useCity('mardin'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.name).toBe('Mardin');
  });

  it('returns null for an unknown id instead of failing', async () => {
    const { result } = await renderHook(() => useCity('atlantis'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBeNull();
  });
});
