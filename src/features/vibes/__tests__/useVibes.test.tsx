import { renderHook, waitFor } from '@testing-library/react-native';

import { repository } from '@/data';
import { useVibes } from '@/features/vibes';
import { createQueryWrapper } from '@/test';

describe('useVibes', () => {
  it('loads the vibes in display order', async () => {
    const { result } = await renderHook(() => useVibes(), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.map((vibe) => vibe.id).slice(0, 3)).toEqual([
      'sea',
      'nightlife',
      'culture',
    ]);
  });

  it('surfaces repository failures as an error state', async () => {
    const spy = jest.spyOn(repository, 'getVibes').mockRejectedValueOnce(new Error('offline'));
    const { result } = await renderHook(() => useVibes(), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error?.message).toBe('offline');
    spy.mockRestore();
  });
});
