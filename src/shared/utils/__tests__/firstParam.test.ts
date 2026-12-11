import { firstParam } from '@/shared/utils';

describe('firstParam', () => {
  it('returns a single value as is', () => {
    expect(firstParam('kas')).toBe('kas');
  });

  it('takes the first value of a repeated param', () => {
    expect(firstParam(['kas', 'bodrum'])).toBe('kas');
  });

  it('returns an empty string when the param is missing', () => {
    expect(firstParam(undefined)).toBe('');
    expect(firstParam([])).toBe('');
  });
});
