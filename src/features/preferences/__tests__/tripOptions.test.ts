import { DESTINATION_AREAS } from '@/data/schemas';

import { areasForScope, scopeOf } from '../components/tripOptions';

describe('trip scope', () => {
  it('reads the scope a saved area list stands for', () => {
    expect(scopeOf(undefined)).toBe('all');
    expect(scopeOf([])).toBe('all');
    expect(scopeOf(['domestic'])).toBe('domestic');
    expect(scopeOf(['europe'])).toBe('abroad');
    expect(scopeOf(['balkans', 'asia'])).toBe('abroad');
    expect(scopeOf(['domestic', 'europe'])).toBe('all');
    expect(scopeOf(DESTINATION_AREAS)).toBe('all');
  });

  it('turns a scope back into an area filter', () => {
    expect(areasForScope('all')).toBeUndefined();
    expect(areasForScope('domestic')).toEqual(['domestic']);
    expect(areasForScope('abroad')).toEqual(
      DESTINATION_AREAS.filter((area) => area !== 'domestic'),
    );
  });
});
