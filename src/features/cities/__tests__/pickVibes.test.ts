import { mockDataset } from '@/data/mock';

import { orderVibes, pictureVibes } from '../components/CityVibeFit/pickVibes';

import type { City } from '@/data';

const { cities, vibes, experiences } = mockDataset;

function setUp(city: City, picked: string[] = []) {
  const ordered = orderVibes(vibes, city, picked);
  const own = experiences.filter((item) => item.cityId === city.id);
  return { ordered, pictures: pictureVibes(ordered, city, own) };
}

function cityById(id: string): City {
  const city = cities.find((item) => item.id === id);
  if (city === undefined) {
    throw new Error(`No city "${id}"`);
  }
  return city;
}

describe('orderVibes', () => {
  it('leads with the strongest vibe, then the picks in their order', () => {
    const { ordered } = setUp(cityById('kapadokya'), ['nightlife', 'romantic']);
    expect(ordered.slice(0, 3).map(({ id }) => id)).toEqual([
      'photography',
      'nightlife',
      'romantic',
    ]);
  });

  it('is empty for a city without scores', () => {
    expect(setUp({ ...cityById('kas'), vibeScores: {} }).ordered).toEqual([]);
  });
});

describe('pictureVibes', () => {
  it.each(cities.map((city) => [city.id, city] as const))(
    'shows %s by its own photos, each at most once',
    (_id, city) => {
      const { ordered, pictures } = setUp(city);
      const shown = ordered.map(({ id }) => pictures.get(id));
      expect(shown).not.toContain(undefined);
      const ownPhotos = shown.filter((picture) => picture?.experience !== undefined);
      expect(new Set(ownPhotos.map((picture) => picture?.imageUrl)).size).toBe(ownPhotos.length);
      expect(ownPhotos.length).toBeGreaterThan(0);
    },
  );

  it('gives the cover to the strongest scenic vibe nothing in the city shows', () => {
    const city = cityById('kapadokya');
    const { pictures } = setUp(city, ['nightlife', 'nature', 'romantic']);
    expect(pictures.get('romantic')?.imageUrl).toBe(city.coverImageUrl);
    expect(pictures.get('nightlife')?.imageUrl).not.toBe(city.coverImageUrl);

    const bodrum = cityById('bodrum');
    const food = setUp(bodrum, ['romantic', 'food']).pictures.get('food');
    expect(food?.imageUrl).not.toBe(bodrum.coverImageUrl);
  });
});
