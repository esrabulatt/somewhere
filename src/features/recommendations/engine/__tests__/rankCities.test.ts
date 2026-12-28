import { makeCity } from '@/test/cityFactory';

import { ENGINE_CONFIG } from '../config';
import { rankCities } from '../rankCities';

const ids = (results: ReturnType<typeof rankCities>) => results.map((r) => r.city.id);

describe('rankCities', () => {
  it('returns an empty list for an empty selection instead of failing', () => {
    expect(
      rankCities([makeCity({ id: 'a', vibeScores: { sea: 99 } })], { selectedVibes: [] }),
    ).toEqual([]);
  });

  it('sorts by match score, highest first, and drops eliminated cities', () => {
    const cities = [
      makeCity({ id: 'mid', vibeScores: { sea: 70 } }),
      makeCity({ id: 'low', vibeScores: { sea: 20 } }),
      makeCity({ id: 'top', vibeScores: { sea: 95 } }),
    ];
    expect(ids(rankCities(cities, { selectedVibes: ['sea'] }))).toEqual(['top', 'mid']);
  });

  it('offers the closest cities when none reaches the vibe threshold', () => {
    const cities = [
      makeCity({ id: 'dry', vibeScores: { sea: 0 } }),
      makeCity({ id: 'damp', vibeScores: { sea: 30 } }),
    ];
    const results = rankCities(cities, { selectedVibes: ['sea'] });
    expect(ids(results)).toEqual(['damp', 'dry']);
    expect(results[0]).toMatchObject({
      relaxed: ['vibes'],
      reasons: [{ key: 'recommendations.why.closestMatch' }],
      caveats: [{ key: 'recommendations.caveat.weakVibe' }],
    });
  });

  it('breaks ties on the first vibe, then alphabetically', () => {
    const cities = [
      // 70*0.6 + 75*0.4 = 72
      makeCity({ id: 'b', name: 'Beta', vibeScores: { sea: 70, culture: 75 } }),
      // 80*0.6 + 60*0.4 = 72, stronger first vibe
      makeCity({ id: 'a', name: 'Alfa', vibeScores: { sea: 80, culture: 60 } }),
      makeCity({ id: 'z', name: 'Zeytin', vibeScores: { sea: 80, culture: 60 } }),
      makeCity({ id: 'c', name: 'Çamlık', vibeScores: { sea: 80, culture: 60 } }),
    ];
    // Turkish collation puts Ç right after C, before Z.
    expect(ids(rankCities(cities, { selectedVibes: ['sea', 'culture'] }))).toEqual([
      'a',
      'c',
      'z',
      'b',
    ]);
  });

  it(`returns at most ${ENGINE_CONFIG.maxResults} results`, () => {
    const cities = Array.from({ length: 12 }, (_, i) =>
      makeCity({ id: `city-${i}`, vibeScores: { sea: 50 + i } }),
    );
    const results = rankCities(cities, { selectedVibes: ['sea'] });
    expect(results).toHaveLength(ENGINE_CONFIG.maxResults);
    expect(results[0]?.city.id).toBe('city-11');
  });

  it('attaches scores and explanations to each result', () => {
    const [result] = rankCities([makeCity({ id: 'kas', vibeScores: { sea: 92 } })], {
      selectedVibes: ['sea'],
      preferences: { season: 'summer' },
    });
    // 92*0.7 + 100*0.3 = 94.4
    expect(result).toMatchObject({
      matchScore: 94,
      matchedVibes: ['sea'],
      relaxed: [],
      reasons: [
        { key: 'recommendations.why.strongVibe', params: { vibe: 'sea', score: 92 } },
        { key: 'recommendations.why.seasonMatch', params: { season: 'summer' } },
      ],
      caveats: [],
    });
  });
});
