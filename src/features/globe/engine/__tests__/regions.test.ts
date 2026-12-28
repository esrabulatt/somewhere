import { makeCity } from '@/test/cityFactory';

import {
  citiesForRegion,
  continentOf,
  fitsBudget,
  regionAreas,
  regionForAreas,
  summariseRegion,
} from '../index';

const price = (travel: number, daily: number) => ({
  tripCost: { currency: 'TRY' as const, travelPerPerson: travel, dailyPerPerson: daily },
  recommendedDays: { min: 2, max: 3 },
});

const cities = [
  makeCity({ id: 'kas', routeIds: ['a', 'b'], ...price(4000, 4000) }), // 12.000
  makeCity({ id: 'ayder', routeIds: ['c'], ...price(5000, 3000) }), // 11.000
  makeCity({ id: 'bodrum', routeIds: ['d'], ...price(5000, 6000) }), // 17.000
  makeCity({ id: 'kotor', destinationArea: 'balkans', routeIds: ['e'], ...price(11000, 4500) }),
  makeCity({ id: 'nowhere', routeIds: ['f'] }),
];

describe('regions', () => {
  it('counts the Balkans in Europe and the Middle East in Asia', () => {
    expect(regionAreas('europe')).toEqual(['europe', 'balkans']);
    expect(regionAreas('asia')).toEqual(['asia', 'middle-east']);
    expect(regionAreas('africa')).toEqual(['africa']);
    expect(continentOf('balkans')).toBe('europe');
    expect(continentOf('middle-east')).toBe('asia');
    expect(continentOf('oceania')).toBe('oceania');
  });

  it('reads the region a saved area filter stands for', () => {
    expect(regionForAreas(undefined)).toBe('all');
    expect(regionForAreas([])).toBe('all');
    expect(regionForAreas(['domestic'])).toBe('domestic');
    expect(regionForAreas(['balkans', 'europe'])).toBe('europe');
    expect(regionForAreas(['balkans'])).toBe('balkans');
    expect(regionForAreas(['domestic', 'asia'])).toBeNull();
  });
});

describe('region summaries', () => {
  it('counts cities and routes and finds the cheapest trip', () => {
    expect(summariseRegion(cities, 'domestic')).toEqual({
      area: 'domestic',
      cityCount: 4,
      routeCount: 5,
      fromAmount: 11000,
    });
    expect(summariseRegion(cities, 'europe')).toMatchObject({ cityCount: 1, routeCount: 1 });
  });

  it('says a region without cities has nothing yet', () => {
    expect(summariseRegion(cities, 'middle-east')).toEqual({
      area: 'middle-east',
      cityCount: 0,
      routeCount: 0,
      fromAmount: null,
    });
  });

  it('lists the cities within budget, cheapest first, and leaves out unpriced ones', () => {
    expect(citiesForRegion(cities, 'domestic', 15_000).map((city) => city.id)).toEqual([
      'ayder',
      'kas',
    ]);
    expect(citiesForRegion(cities, 'europe', undefined).map((city) => city.id)).toEqual(['kotor']);
    expect(cities.filter((city) => fitsBudget(city, 30_000)).map((city) => city.id)).not.toContain(
      'nowhere',
    );
  });
});
