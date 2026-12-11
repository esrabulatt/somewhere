import { recommendationService } from '@/features/recommendations';

const topIds = async (selectedVibes: string[]) =>
  (await recommendationService.getRecommendations({ selectedVibes }))
    .slice(0, 3)
    .map((result) => result.city.id);

describe('recommendationService on the mock catalogue', () => {
  it('puts the obvious cities first for single vibes', async () => {
    await expect(topIds(['sea'])).resolves.toEqual(['kas', 'fethiye', 'bodrum']);
    expect((await topIds(['culture']))[0]).toBe('mardin');
    expect((await topIds(['nature']))[0]).toBe('ayder');
  });

  it('respects pick order for combined vibes', async () => {
    expect((await topIds(['nightlife', 'food']))[0]).toBe('istanbul');
    expect((await topIds(['romantic', 'photography']))[0]).toBe('kapadokya');
  });

  it('never recommends a city that cannot offer the first vibe', async () => {
    const results = await recommendationService.getRecommendations({ selectedVibes: ['sea'] });
    expect(results.map((r) => r.city.id)).not.toEqual(expect.arrayContaining(['mardin', 'ayder']));
  });
});
