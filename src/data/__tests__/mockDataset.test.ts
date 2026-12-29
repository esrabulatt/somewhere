import Ionicons from '@expo/vector-icons/Ionicons';

import { collectContentKeys, countryContentKey, datasetSchema } from '@/data';
import { mockDataset } from '@/data/mock';
import { hasContentTranslation } from '@/lib';
import { SUPPORTED_LANGUAGES } from '@/shared/constants';
import { getVibeColor, vibeColors } from '@/theme';

const dataset = datasetSchema.parse(mockDataset);

describe('mock dataset', () => {
  it('passes schema and reference validation', () => {
    const result = datasetSchema.safeParse(mockDataset);
    expect(result.error?.issues ?? []).toEqual([]);
  });

  it('has at least 12 cities, each with 4+ experiences and 3+ routes', () => {
    expect(dataset.cities.length).toBeGreaterThanOrEqual(12);
    for (const city of dataset.cities) {
      const experiences = dataset.experiences.filter((item) => item.cityId === city.id);
      expect([city.id, experiences.length >= 4]).toEqual([city.id, true]);
      expect([city.id, city.routeIds.length >= 3]).toEqual([city.id, true]);
    }
  });

  it('names foods, drinks and well-known places to eat in every city', () => {
    for (const city of dataset.cities) {
      const count = (kind: 'food' | 'drink') =>
        (city.dishes ?? []).filter((dish) => dish.kind === kind).length;
      expect([city.id, count('food') >= 2, count('drink') >= 2]).toEqual([city.id, true, true]);
      expect([city.id, (city.restaurants ?? []).length >= 2]).toEqual([city.id, true]);
    }
  });

  it('offers a different mood with every route of a city', () => {
    for (const city of dataset.cities) {
      const vibes = dataset.routes
        .filter((route) => route.cityId === city.id)
        .map((route) => route.primaryVibe);
      expect([city.id, new Set(vibes).size]).toEqual([city.id, vibes.length]);
    }
  });

  it('keeps every stop within a day trip of its city', () => {
    const KM_PER_DEGREE = 111;
    const DAY_TRIP_KM = 100;
    for (const route of dataset.routes) {
      const city = dataset.cities.find((item) => item.id === route.cityId);
      const home = city?.coordinates ?? { latitude: 0, longitude: 0 };
      const far = route.days
        .flatMap((day) => day.stops)
        .filter(({ coordinates: { latitude, longitude } }) => {
          const east = (longitude - home.longitude) * Math.cos((home.latitude * Math.PI) / 180);
          return Math.hypot(latitude - home.latitude, east) * KM_PER_DEGREE > DAY_TRIP_KM;
        })
        .map((stop) => stop.name);
      expect([route.id, far]).toEqual([route.id, []]);
    }
  });

  it('gives every city a score for every vibe, with clearly different profiles', () => {
    const vibeIds = dataset.vibes.map((vibe) => vibe.id).sort();
    const profiles = new Set<string>();
    for (const city of dataset.cities) {
      expect(Object.keys(city.vibeScores).sort()).toEqual(vibeIds);
      const scores = Object.values(city.vibeScores);
      expect(Math.max(...scores) - Math.min(...scores)).toBeGreaterThanOrEqual(40);
      profiles.add(vibeIds.map((id) => city.vibeScores[id]).join(','));
    }
    expect(profiles.size).toBe(dataset.cities.length);
  });

  it('uses real Ionicons glyphs and known colour tokens for vibes', () => {
    for (const vibe of dataset.vibes) {
      expect([vibe.id, Object.hasOwn(Ionicons.glyphMap, vibe.icon)]).toEqual([vibe.id, true]);
      expect(getVibeColor(vibe.colorToken)).not.toBe(vibeColors.default);
    }
  });

  it.each(SUPPORTED_LANGUAGES)('has %s text for every content key it uses', (language) => {
    const missing = collectContentKeys(dataset).filter(
      (key) => !hasContentTranslation(key, language),
    );
    expect(missing).toEqual([]);
  });
});

describe('countryContentKey', () => {
  it('lowercases the ISO code', () => {
    expect(countryContentKey('ME')).toBe('countries.me');
  });
});
