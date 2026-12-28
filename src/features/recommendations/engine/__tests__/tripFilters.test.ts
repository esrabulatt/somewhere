import { makeCity } from '@/test/cityFactory';

import { buildExplanation } from '../buildExplanation';
import { ENGINE_CONFIG } from '../config';
import { normalizeInput } from '../normalizeInput';
import { rankCities } from '../rankCities';
import { estimateTripCost, isInAreas, isWithinBudget, tripDays } from '../tripFilters';

import type { TripCost, TripFilters } from '@/data/schemas';

const cost = (travelPerPerson: number, dailyPerPerson: number): TripCost => ({
  currency: 'TRY',
  travelPerPerson,
  dailyPerPerson,
});

describe('tripDays', () => {
  it('prefers the planned length, then the shortest recommended stay, then a default', () => {
    const city = makeCity({ id: 'a', recommendedDays: { min: 4, max: 6 } });
    expect(tripDays(city, { durationDays: 2 })).toBe(2);
    expect(tripDays(city, {})).toBe(4);
    const { recommendedDays: _days, ...withoutDays } = city;
    expect(tripDays(withoutDays, {})).toBe(ENGINE_CONFIG.defaultTripDays);
  });
});

describe('estimateTripCost', () => {
  it('adds the journey to the daily cost for each day', () => {
    expect(estimateTripCost(makeCity({ id: 'a', tripCost: cost(4500, 4000) }), 3)).toBe(16500);
  });

  it('is unknown without a price', () => {
    expect(estimateTripCost(makeCity({ id: 'a' }), 3)).toBeNull();
  });
});

describe('isInAreas and isWithinBudget', () => {
  const kas = makeCity({
    id: 'kas',
    tripCost: cost(4500, 4000),
    recommendedDays: { min: 3, max: 5 },
  });
  const kotor = makeCity({ id: 'kotor', destinationArea: 'balkans', tripCost: cost(11000, 4500) });

  it('lets everything through without filters', () => {
    expect(isInAreas(kas, {})).toBe(true);
    expect(isInAreas(kas, { areas: [] })).toBe(true);
    expect(isWithinBudget(kas, {}, {})).toBe(true);
  });

  it('keeps only the chosen areas', () => {
    expect(isInAreas(kas, { areas: ['balkans'] })).toBe(false);
    expect(isInAreas(kotor, { areas: ['balkans', 'europe'] })).toBe(true);
  });

  it('keeps a city whose trip fits the budget, for the planned number of days', () => {
    expect(isWithinBudget(kas, { budgetAmount: 20000 }, {})).toBe(true);
    expect(isWithinBudget(kas, { budgetAmount: 16500 }, {})).toBe(true);
    expect(isWithinBudget(kas, { budgetAmount: 20000 }, { durationDays: 5 })).toBe(false);
  });

  it('leaves out a city without a price when there is a budget', () => {
    expect(isWithinBudget(makeCity({ id: 'unknown' }), { budgetAmount: 1_000_000 }, {})).toBe(
      false,
    );
  });
});

describe('rankCities with filters', () => {
  it('drops cities over budget or outside the areas before ranking', () => {
    const cities = [
      makeCity({ id: 'cheap', vibeScores: { sea: 70 }, tripCost: cost(2000, 3000) }),
      makeCity({ id: 'dear', vibeScores: { sea: 95 }, tripCost: cost(9000, 9000) }),
      makeCity({
        id: 'abroad',
        destinationArea: 'europe',
        vibeScores: { sea: 90 },
        tripCost: cost(1000, 1000),
      }),
    ];
    const results = rankCities(cities, {
      selectedVibes: ['sea'],
      filters: { budgetAmount: 20000, areas: ['domestic'] },
    });
    expect(results.map((result) => result.city.id)).toEqual(['cheap']);
    expect(results[0]?.estimate).toEqual({ amount: 11000, days: 3 });
    expect(results[0]?.reasons).toContainEqual({
      key: 'recommendations.why.withinBudget',
      params: { estimate: 11000, days: 3 },
    });
  });
});

describe('rankCities when nothing meets every limit', () => {
  const cities = [
    makeCity({ id: 'dear', vibeScores: { sea: 95 }, tripCost: cost(9000, 9000) }),
    makeCity({ id: 'cheap', vibeScores: { sea: 60 }, tripCost: cost(2000, 3000) }),
    makeCity({ id: 'dry', vibeScores: { sea: 10 }, tripCost: cost(1000, 1000) }),
    makeCity({
      id: 'abroad',
      destinationArea: 'europe',
      vibeScores: { sea: 90 },
      tripCost: cost(1000, 5000),
    }),
  ];
  const search = (filters: TripFilters) => {
    const results = rankCities(cities, { selectedVibes: ['sea'], filters });
    return { ids: results.map(({ city }) => city.id), first: results[0] };
  };

  it('goes over the budget rather than offer a city that does not suit the vibes', () => {
    const { ids, first } = search({ budgetAmount: 5000 });
    expect(ids).toEqual(['cheap', 'abroad', 'dear']);
    expect(first?.relaxed).toEqual(['budget']);
  });

  it('goes over the budget inside the area, cheapest first, and says so', () => {
    const { ids, first } = search({ budgetAmount: 1000, areas: ['domestic'] });
    expect(ids).toEqual(['cheap', 'dear']);
    expect(first?.relaxed).toEqual(['budget']);
    expect(first?.caveats).toContainEqual({
      key: 'recommendations.caveat.overBudget',
      params: { estimate: 11000, days: 3 },
    });
    expect(first?.reasons.map(({ key }) => key)).not.toContain('recommendations.why.withinBudget');
  });

  it('leaves the area only when it has no city at all, still within the budget', () => {
    const { ids, first } = search({ budgetAmount: 20000, areas: ['africa'] });
    expect(ids).toEqual(['abroad', 'cheap']);
    expect(first?.relaxed).toEqual(['areas']);
    expect(first?.caveats).toContainEqual({
      key: 'recommendations.caveat.outsideAreas',
      params: {},
    });
  });
});

describe('rankCities estimates', () => {
  it('prices each result for the planned length, or leaves the price unknown', () => {
    const results = rankCities(
      [
        makeCity({ id: 'priced', vibeScores: { sea: 90 }, tripCost: cost(1000, 2000) }),
        makeCity({ id: 'unpriced', vibeScores: { sea: 80 } }),
      ],
      { selectedVibes: ['sea'], preferences: { durationDays: 4 } },
    );
    expect(results.map((result) => result.estimate)).toEqual([{ amount: 9000, days: 4 }, null]);
  });
});

describe('buildExplanation and budgets', () => {
  it('says nothing about money without a budget or without a price', () => {
    const priced = makeCity({ id: 'a', vibeScores: { sea: 90 }, tripCost: cost(1000, 1000) });
    const unpriced = makeCity({ id: 'b', vibeScores: { sea: 90 } });
    const keys = (city: typeof priced, budgetAmount?: number) =>
      buildExplanation(
        city,
        normalizeInput({
          selectedVibes: ['sea'],
          ...(budgetAmount !== undefined && { filters: { budgetAmount } }),
        }),
      ).reasons.map((reason) => reason.key);
    expect(keys(priced)).not.toContain('recommendations.why.withinBudget');
    expect(keys(unpriced, 50000)).not.toContain('recommendations.why.withinBudget');
  });
});
