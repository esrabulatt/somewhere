import type {
  CityInput,
  DatasetInput,
  ExperienceInput,
  RouteInput,
  VibeInput,
} from '@/data/schemas';

const POINT = { latitude: 36.2, longitude: 29.6 };
const IMAGE = 'https://example.com/photo.jpg';

export const validVibe: VibeInput = {
  id: 'sea',
  titleKey: 'vibes.sea.title',
  descriptionKey: 'vibes.sea.description',
  icon: 'water-outline',
  imageUrl: IMAGE,
  colorToken: 'sea',
};

export const validCity: CityInput = {
  id: 'kas',
  name: 'Kaş',
  countryCode: 'TR',
  region: 'Antalya',
  destinationArea: 'domestic',
  coordinates: POINT,
  coverImageUrl: IMAGE,
  blurhash: 'LEHV6nWB2yk8pyo0adR*.7kCMdnj',
  summaryKey: 'cities.kas.summary',
  vibeScores: { sea: 92 },
  budgetLevel: 'medium',
  bestSeasons: ['summer'],
  recommendedDays: { min: 3, max: 5 },
  suitableFor: ['couple'],
  travelStyles: ['relaxed'],
  transportModes: ['flight'],
  highlightExperienceIds: ['kas-kaputas'],
  routeIds: ['kas-coast'],
};

export const validExperience: ExperienceInput = {
  id: 'kas-kaputas',
  cityId: 'kas',
  vibeIds: ['sea'],
  titleKey: 'experiences.kas-kaputas.title',
  descriptionKey: 'experiences.kas-kaputas.description',
  imageUrl: IMAGE,
  durationMinutes: 180,
  priceLevel: 0,
  coordinates: POINT,
  tipsKeys: ['experiences.kas-kaputas.tips.1'],
};

export const validRoute: RouteInput = {
  id: 'kas-coast',
  cityId: 'kas',
  titleKey: 'routes.kas-coast.title',
  primaryVibe: 'sea',
  durationDays: 2,
  days: [
    {
      dayNumber: 1,
      titleKey: 'routes.kas-coast.days.1',
      stops: [
        {
          id: 'd1-s1',
          name: 'Kaputaş',
          time: '09:00',
          durationMinutes: 120,
          coordinates: POINT,
          experienceId: 'kas-kaputas',
        },
        { id: 'd1-s2', name: 'Uzun Çarşı', time: '19:00', durationMinutes: 90, coordinates: POINT },
      ],
    },
    {
      dayNumber: 2,
      titleKey: 'routes.kas-coast.days.2',
      stops: [{ id: 'd2-s1', name: 'Limanağzı', durationMinutes: 150, coordinates: POINT }],
    },
  ],
};

/** A minimal, internally consistent catalogue: one of each record type. */
export function validDataset(): DatasetInput {
  return {
    vibes: [validVibe],
    cities: [validCity],
    routes: [validRoute],
    experiences: [validExperience],
  };
}
