import { renderHook, waitFor } from '@testing-library/react-native';

import { useCityRoutes, useRoute, useRoutes } from '@/features/routes';
import { createQueryWrapper } from '@/test';

describe('useRoute', () => {
  it('loads a route with its days', async () => {
    const { result } = await renderHook(() => useRoute('kas-slow-coast'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.days.map((day) => day.dayNumber)).toEqual([1, 2, 3]);
  });

  it('returns null for an unknown id', async () => {
    const { result } = await renderHook(() => useRoute('nowhere'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBeNull();
  });
});

describe('useCityRoutes', () => {
  it('lists only the routes of the given city', async () => {
    const { result } = await renderHook(() => useCityRoutes('istanbul'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.map((route) => route.id)).toEqual([
      'istanbul-flavours',
      'istanbul-night-out',
      'istanbul-historic-peninsula',
      'istanbul-bosphorus',
    ]);
  });
});

describe('useRoutes', () => {
  it('lists the routes of every city', async () => {
    const { result } = await renderHook(() => useRoutes(), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const cityIds = new Set(result.current.data?.map((route) => route.cityId));
    expect(cityIds.has('istanbul')).toBe(true);
    expect(cityIds.has('kas')).toBe(true);
  });
});
