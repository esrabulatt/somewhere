import type { City } from '@/data/schemas';

/** A city that fits nothing in particular; override what a test cares about. */
export function makeCity(overrides: Partial<City> & Pick<City, 'id'>): City {
  return {
    name: overrides.id,
    countryCode: 'TR',
    region: 'Test',
    destinationArea: 'domestic',
    coordinates: { latitude: 0, longitude: 0 },
    coverImageUrl: 'https://example.com/city.jpg',
    summaryKey: `cities.${overrides.id}.summary`,
    vibeScores: {},
    budgetLevel: 'medium',
    bestSeasons: ['summer'],
    recommendedDays: { min: 3, max: 5 },
    suitableFor: ['solo', 'friends'],
    travelStyles: ['relaxed'],
    transportModes: ['flight'],
    highlightExperienceIds: [],
    routeIds: [],
    ...overrides,
  };
}
