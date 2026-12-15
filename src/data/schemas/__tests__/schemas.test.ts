import { citySchema, experienceSchema, routeSchema, vibeSchema } from '@/data/schemas';
import { validCity, validExperience, validRoute, validVibe } from '@/test';

describe('vibeSchema', () => {
  it('accepts a valid vibe', () => {
    expect(vibeSchema.safeParse(validVibe).success).toBe(true);
  });

  it.each([
    ['a non kebab-case id', { id: 'Sea Calm' }],
    ['a content key without a dot', { titleKey: 'title' }],
    ['a non-https image', { imageUrl: 'http://example.com/a.jpg' }],
    ['an invalid blurhash', { blurhash: 'nope' }],
  ])('rejects %s', (_, override) => {
    expect(vibeSchema.safeParse({ ...validVibe, ...override }).success).toBe(false);
  });
});

describe('citySchema', () => {
  it('accepts a valid city and keeps optional fields optional', () => {
    const { recommendedDays: _days, blurhash: _hash, ...minimal } = validCity;
    expect(citySchema.safeParse(validCity).success).toBe(true);
    expect(citySchema.safeParse(minimal).success).toBe(true);
  });

  it.each([
    ['a vibe score above 100', { vibeScores: { sea: 101 } }],
    ['a fractional vibe score', { vibeScores: { sea: 50.5 } }],
    ['a lowercase country code', { countryCode: 'tr' }],
    ['an unknown destination area', { destinationArea: 'moon' }],
    [
      'a negative trip cost',
      { tripCost: { currency: 'TRY', travelPerPerson: -1, dailyPerPerson: 1 } },
    ],
    ['repeated seasons', { bestSeasons: ['summer', 'summer'] }],
    ['an inverted day range', { recommendedDays: { min: 5, max: 3 } }],
    ['no suitable traveller type', { suitableFor: [] }],
    ['coordinates out of range', { coordinates: { latitude: 120, longitude: 0 } }],
  ])('rejects %s', (_, override) => {
    expect(citySchema.safeParse({ ...validCity, ...override }).success).toBe(false);
  });
});

describe('experienceSchema', () => {
  it('accepts a valid experience', () => {
    expect(experienceSchema.safeParse(validExperience).success).toBe(true);
  });

  it.each([
    ['a price level outside 0-3', { priceLevel: 4 }],
    ['a zero duration', { durationMinutes: 0 }],
    ['no vibes', { vibeIds: [] }],
  ])('rejects %s', (_, override) => {
    expect(experienceSchema.safeParse({ ...validExperience, ...override }).success).toBe(false);
  });
});

describe('routeSchema', () => {
  const [firstDay, secondDay] = validRoute.days;

  it('accepts a valid route', () => {
    expect(routeSchema.safeParse(validRoute).success).toBe(true);
  });

  it('requires durationDays to match the number of days', () => {
    const result = routeSchema.safeParse({ ...validRoute, durationDays: 3 });
    expect(result.error?.issues.map((issue) => issue.path.join('.'))).toEqual(['durationDays']);
  });

  it('requires days numbered 1..n', () => {
    const days = [firstDay, { ...secondDay, dayNumber: 3 }];
    const result = routeSchema.safeParse({ ...validRoute, days });
    expect(result.error?.issues[0]?.path).toEqual(['days', 1, 'dayNumber']);
  });

  it('rejects duplicate stop ids across days', () => {
    const stops = secondDay?.stops.map((stop) => ({ ...stop, id: 'd1-s1' })) ?? [];
    const result = routeSchema.safeParse({
      ...validRoute,
      days: [firstDay, { ...secondDay, stops }],
    });
    expect(result.error?.issues[0]?.message).toContain('Duplicate stop id');
  });

  it('rejects stop times that go backwards and malformed times', () => {
    const stops = firstDay?.stops.map((stop, i) => ({
      ...stop,
      time: i === 0 ? '20:00' : '08:00',
    }));
    const backwards = routeSchema.safeParse({
      ...validRoute,
      days: [{ ...firstDay, stops }, secondDay],
    });
    expect(backwards.error?.issues[0]?.path).toEqual(['days', 0, 'stops', 1, 'time']);

    const badTime = firstDay?.stops.map((stop) => ({ ...stop, time: '25:00' }));
    const malformed = routeSchema.safeParse({
      ...validRoute,
      days: [{ ...firstDay, stops: badTime }, secondDay],
    });
    expect(malformed.success).toBe(false);
  });
});
