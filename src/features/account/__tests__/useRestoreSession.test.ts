import { renderHook } from '@testing-library/react-native';

import { useRestoreSession } from '@/features/account';

import { authClient } from '../services';

afterEach(() => jest.restoreAllMocks());

it('restores the session once, and survives storage that fails', async () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  const restore = jest.spyOn(authClient, 'restore').mockRejectedValue(new Error('locked'));
  const { rerender } = await renderHook(() => useRestoreSession());
  await rerender(undefined);
  expect(restore).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalled();
});
