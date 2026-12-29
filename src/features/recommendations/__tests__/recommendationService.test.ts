import { recommendationService } from '@/features/recommendations';

import type { TripFilters } from '@/data';

const IN_TURKIYE: TripFilters = { areas: ['domestic'] };

const topIds = async (selectedVibes: string[], filters: TripFilters = {}) =>
  (await recommendationService.getRecommendations({ selectedVibes, filters }))
    .slice(0, 3)
    .map((result) => result.city.id);

describe('recommendationService on the mock catalogue', () => {
  it('puts the obvious cities first for single vibes', async () => {
    await expect(topIds(['sea'], IN_TURKIYE)).resolves.toEqual(['kas', 'datca', 'fethiye']);
    expect((await topIds(['culture'], IN_TURKIYE))[0]).toBe('sanliurfa');
    expect((await topIds(['nature'], IN_TURKIYE))[0]).toBe('ayder');
    expect((await topIds(['food'], IN_TURKIYE))[0]).toBe('gaziantep');
  });

  it('looks around the world without an area', async () => {
    expect((await topIds(['sea']))[0]).toBe('rio');
    expect((await topIds(['culture']))[0]).toBe('cairo');
    expect((await topIds(['nature']))[0]).toBe('queenstown');
  });

  it('respects pick order for combined vibes', async () => {
    expect((await topIds(['nightlife', 'food'], IN_TURKIYE))[0]).toBe('istanbul');
    expect((await topIds(['romantic', 'photography'], IN_TURKIYE))[0]).toBe('kapadokya');
  });

  it('never recommends a city that cannot offer the first vibe', async () => {
    const results = await recommendationService.getRecommendations({ selectedVibes: ['sea'] });
    expect(results.map((r) => r.city.id)).not.toEqual(expect.arrayContaining(['mardin', 'ayder']));
  });
});
