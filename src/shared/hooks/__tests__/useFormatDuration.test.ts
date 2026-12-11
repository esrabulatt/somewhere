import { renderHook } from '@testing-library/react-native';

import { useFormatDuration } from '@/shared/hooks';

describe('useFormatDuration', () => {
  it('formats minutes, whole hours and mixed lengths', async () => {
    const { result } = await renderHook(() => useFormatDuration());
    expect(result.current(45)).toBe('45 dk');
    expect(result.current(120)).toBe('2 sa');
    expect(result.current(150)).toBe('2 sa 30 dk');
  });
});
