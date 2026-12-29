import { makeCity } from '@/test/cityFactory';

import { ENGINE_CONFIG } from '../config';
import { rankCities } from '../rankCities';
import { isInAreas, tripDays } from '../tripFilters';

import type { TripFilters } from '@/data/schemas';

describe('tripDays', () => {
  it('prefers the planned length, then the shortest recommended stay, then a default', () => {
    const city = makeCity({ id: 'a', recommendedDays: { min: 4, max: 6 } });
    expect(tripDays(city, { durationDays: 2 })).toBe(2);
    expect(tripDays(city, {})).toBe(4);
    const { recommendedDays: _days, ...withoutDays } = city;
    expect(tripDays(withoutDays, {})).toBe(ENGINE_CONFIG.defaultTripDays);
  });
});

describe('isInAreas', () => {
  const kas = makeCity({ id: 'kas' });
  const kotor = makeCity({ id: 'kotor', destinationArea: 'balkans' });

  it('lets everything through without filters', () => {
    expect(isInAreas(kas, {})).toBe(true);
    expect(isInAreas(kas, { areas: [] })).toBe(true);
  });

  it('keeps only the chosen areas', () => {
    expect(isInAreas(kas, { areas: ['balkans'] })).toBe(false);
    expect(isInAreas(kotor, { areas: ['balkans', 'europe'] })).toBe(true);
  });
});

describe('rankCities with areas', () => {
  const cities = [
    makeCity({ id: 'fair', vibeScores: { sea: 60 } }),
    makeCity({ id: 'best', vibeScores: { sea: 95 } }),
    makeCity({ id: 'dry', destinationArea: 'balkans', vibeScores: { sea: 10 } }),
    makeCity({ id: 'abroad', destinationArea: 'europe', vibeScores: { sea: 90 } }),
  ];
  const search = (filters: TripFilters) => {
    const results = rankCities(cities, { selectedVibes: ['sea'], filters });
    return { ids: results.map(({ city }) => city.id), first: results[0] };
  };

  it('drops cities outside the areas before ranking', () => {
    const { ids, first } = search({ areas: ['domestic'] });
    expect(ids).toEqual(['best', 'fair']);
    expect(first?.relaxed).toEqual([]);
  });

  it('stays in the area even when nothing there suits the vibes', () => {
    const { ids, first } = search({ areas: ['balkans'] });
    expect(ids).toEqual(['dry']);
    expect(first?.relaxed).toEqual(['vibes']);
  });

  it('leaves the area only when it has no city at all, and says so', () => {
    const { ids, first } = search({ areas: ['africa'] });
    expect(ids).toEqual(['best', 'abroad', 'fair']);
    expect(first?.relaxed).toEqual(['areas']);
    expect(first?.caveats).toContainEqual({
      key: 'recommendations.caveat.outsideAreas',
      params: {},
    });
  });
});
