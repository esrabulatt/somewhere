import { renderHook, waitFor } from '@testing-library/react-native';

import { useCityExperiences, useExperience, useExperiences } from '@/features/experiences';
import { createQueryWrapper } from '@/test';

describe('useExperience', () => {
  it('loads an experience by id', async () => {
    const { result } = await renderHook(() => useExperience('kapadokya-balloon'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.cityId).toBe('kapadokya');
  });

  it('returns null for an unknown id', async () => {
    const { result } = await renderHook(() => useExperience('nothing'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBeNull();
  });
});

describe('useCityExperiences', () => {
  it('lists only the experiences of the given city', async () => {
    const { result } = await renderHook(() => useCityExperiences('ayder'), {
      wrapper: createQueryWrapper(),
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const cityIds = new Set(result.current.data?.map((item) => item.cityId));
    expect([...cityIds]).toEqual(['ayder']);
    expect(result.current.data?.length).toBeGreaterThanOrEqual(4);
  });
});

describe('useExperiences', () => {
  it('lists the experiences of every city', async () => {
    const { result } = await renderHook(() => useExperiences(), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const ids = result.current.data?.map((item) => item.id);
    expect(ids).toContain('kapadokya-balloon');
    expect(ids).toContain('kas-kekova-kayak');
  });
});
