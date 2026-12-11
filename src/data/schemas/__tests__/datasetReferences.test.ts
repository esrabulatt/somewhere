import { datasetSchema } from '@/data/schemas';
import { validCity, validDataset, validExperience, validRoute } from '@/test';

function issueMessages(input: unknown): string[] {
  const result = datasetSchema.safeParse(input);
  return result.success ? [] : result.error.issues.map((issue) => issue.message);
}

describe('datasetSchema references', () => {
  it('accepts a consistent dataset', () => {
    expect(issueMessages(validDataset())).toEqual([]);
  });

  it('rejects duplicate ids', () => {
    const dataset = validDataset();
    expect(issueMessages({ ...dataset, cities: [validCity, validCity] })).toEqual(
      expect.arrayContaining(['Duplicate id "kas"']),
    );
  });

  it('rejects city scores, highlights and routes that point nowhere', () => {
    const city = {
      ...validCity,
      vibeScores: { sea: 90, unknown: 10 },
      highlightExperienceIds: ['missing'],
      routeIds: ['kas-coast', 'missing-route'],
    };
    expect(issueMessages({ ...validDataset(), cities: [city] })).toEqual([
      'Unknown vibe "unknown"',
      '"missing" is not in this city',
      '"missing-route" is not a route of this city',
    ]);
  });

  it('rejects routes with an unknown city, vibe or experience', () => {
    const [day] = validRoute.days;
    const route = {
      ...validRoute,
      cityId: 'nowhere',
      primaryVibe: 'party',
      days: [
        { ...day, stops: [{ ...day?.stops[0], experienceId: 'ghost' }] },
        ...validRoute.days.slice(1),
      ],
    };
    const messages = issueMessages({ ...validDataset(), routes: [route] });
    expect(messages).toEqual(
      expect.arrayContaining([
        'Unknown city "nowhere"',
        'Unknown vibe',
        '"ghost" is not an experience of this city',
      ]),
    );
  });

  it('rejects a route its city does not list', () => {
    const route = { ...validRoute, id: 'kas-other' };
    expect(issueMessages({ ...validDataset(), routes: [validRoute, route] })).toContain(
      'Route is not listed by its city',
    );
  });

  it('rejects experiences with an unknown city or vibe', () => {
    const orphan = { ...validExperience, id: 'orphan', cityId: 'nowhere', vibeIds: ['party'] };
    expect(issueMessages({ ...validDataset(), experiences: [validExperience, orphan] })).toEqual([
      'Unknown city',
      'Unknown vibe "party"',
    ]);
  });
});
