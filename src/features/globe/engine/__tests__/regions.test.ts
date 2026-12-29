import { makeCity } from '@/test/cityFactory';

import {
  citiesForRegion,
  continentOf,
  regionAreas,
  regionForAreas,
  searchRegion,
  summariseRegion,
} from '../index';

const cities = [
  makeCity({ id: 'kas', name: 'Kaş', routeIds: ['a', 'b'] }),
  makeCity({ id: 'ayder', name: 'Ayder', routeIds: ['c'] }),
  makeCity({ id: 'bodrum', name: 'Bodrum', routeIds: ['d'] }),
  makeCity({ id: 'kotor', name: 'Kotor', destinationArea: 'balkans', routeIds: ['e'] }),
];
const ids = (list: { id: string }[]) => list.map((city) => city.id);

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
  it('counts cities and routes', () => {
    expect(summariseRegion(cities, 'domestic')).toEqual({
      area: 'domestic',
      cityCount: 3,
      routeCount: 4,
    });
    expect(summariseRegion(cities, 'europe')).toMatchObject({ cityCount: 1, routeCount: 1 });
    expect(summariseRegion(cities, 'middle-east')).toMatchObject({ cityCount: 0, routeCount: 0 });
  });

  it('lists the cities by name', () => {
    expect(ids(citiesForRegion(cities, 'domestic'))).toEqual(['ayder', 'bodrum', 'kas']);
    expect(ids(citiesForRegion(cities, 'europe'))).toEqual(['kotor']);
    expect(citiesForRegion(cities, 'all')).toHaveLength(cities.length);
  });

  it('looks elsewhere for a region without cities', () => {
    expect(searchRegion(cities, 'domestic').isElsewhere).toBe(false);
    const { cities: shown, isElsewhere } = searchRegion(cities, 'middle-east');
    expect(isElsewhere).toBe(true);
    expect(ids(shown)).toEqual(['ayder', 'bodrum', 'kas', 'kotor']);
  });
});
