import { mockDataset } from '@/data/mock';
import { datasetSchema } from '@/data/schemas';

import { rankCities } from '../engine';
import { createRecommendationService } from '../services/recommendation.service';

import type { RecommendationInput } from '../engine';

const { cities } = datasetSchema.parse(mockDataset);

/** Between them these bring up every kind of reason and caveat. */
const SEARCHES: RecommendationInput[] = [
  { selectedVibes: ['sea', 'food', 'nature'] },
  { selectedVibes: ['nightlife'], filters: { areas: ['domestic'] } },
  ...(['spring', 'winter'] as const).map((season) => ({
    selectedVibes: ['culture', 'sea'],
    preferences: {
      season,
      durationDays: season === 'spring' ? 3 : 20,
      travelers: 'family' as const,
      travelStyle: 'active' as const,
      transport: 'train' as const,
    },
  })),
];

let fetchMock: jest.SpyInstance;

beforeEach(() => {
  fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => fetchMock.mockRestore());

describe('recommendations from the backend', () => {
  it.each(SEARCHES)('sends the search and returns the results untouched: %j', async (input) => {
    const results = rankCities(cities, input);
    fetchMock.mockResolvedValue(new Response(JSON.stringify(results)));
    const service = createRecommendationService('https://api.example.com');
    await expect(service.getRecommendations(input)).resolves.toEqual(results);

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/recommendations',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          selectedVibes: input.selectedVibes,
          preferences: input.preferences ?? {},
          filters: input.filters ?? {},
        }),
      }),
    );
  });

  it('ranks the catalogue on the phone while the backend cannot be reached', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    fetchMock.mockRejectedValue(new TypeError('offline'));
    const service = createRecommendationService('https://api.example.com');
    const input = { selectedVibes: ['sea'] };
    await expect(service.getRecommendations(input)).resolves.toEqual(rankCities(cities, input));
    warn.mockRestore();
  });
});
