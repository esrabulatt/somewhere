import { clamp } from '@/shared/utils';

describe('clamp', () => {
  it('returns the value when it is inside the range', () => {
    expect(clamp(0, 100, 42)).toBe(42);
  });

  it('returns the lower bound when the value is below it', () => {
    expect(clamp(0, 100, -5)).toBe(0);
  });

  it('returns the upper bound when the value is above it', () => {
    expect(clamp(0, 100, 130)).toBe(100);
  });

  it('accepts a range where min equals max', () => {
    expect(clamp(7, 7, 3)).toBe(7);
  });

  it('throws when min is greater than max', () => {
    expect(() => clamp(10, 0, 5)).toThrow(RangeError);
  });
});
