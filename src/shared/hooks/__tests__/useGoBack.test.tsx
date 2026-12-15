import { renderHook } from '@testing-library/react-native';

import { useGoBack } from '@/shared/hooks';

const mockRouter = { canGoBack: jest.fn(), back: jest.fn(), replace: jest.fn() };

jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));

describe('useGoBack', () => {
  beforeEach(() => jest.clearAllMocks());

  it('goes back when there is a screen to return to', async () => {
    mockRouter.canGoBack.mockReturnValue(true);
    const { result } = await renderHook(() => useGoBack());
    result.current();
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('opens the recommendations when there is nothing to go back to', async () => {
    mockRouter.canGoBack.mockReturnValue(false);
    const { result } = await renderHook(() => useGoBack());
    result.current();
    expect(mockRouter.replace).toHaveBeenCalledWith('/explore');
    expect(mockRouter.back).not.toHaveBeenCalled();
  });
});
