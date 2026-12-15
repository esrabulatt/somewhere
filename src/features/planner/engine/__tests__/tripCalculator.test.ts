import { makeCity } from '@/test/cityFactory';

import {
  availableTransports,
  budgetFit,
  calculateTripCost,
  defaultTripOptions,
  resolveTripOptions,
} from '../index';

const city = makeCity({
  id: 'kas',
  transportModes: ['flight', 'bus'],
  tripCost: { currency: 'TRY', travelPerPerson: 4000, dailyPerPerson: 4000 },
  stays: [
    { id: 'a', nameKey: 'x.a', conceptKey: 'x.b', nightlyPrice: { currency: 'TRY', amount: 3000 } },
    { id: 'b', nameKey: 'x.c', conceptKey: 'x.d', nightlyPrice: { currency: 'TRY', amount: 5000 } },
  ],
});

describe('trip options', () => {
  it('groups bus, car and train as ground transport', () => {
    expect(availableTransports(city)).toEqual(['ground', 'flight']);
    expect(availableTransports(makeCity({ id: 'x', transportModes: ['car'] }))).toEqual(['ground']);
  });

  it('starts from the preferences, then from typical choices', () => {
    expect(defaultTripOptions(city, { travelers: 'family', transport: 'bus' })).toEqual({
      travelers: 4,
      stay: 'boutique',
      transport: 'ground',
    });
    expect(defaultTripOptions(city, {})).toEqual({
      travelers: 2,
      stay: 'boutique',
      transport: 'ground',
    });
    const abroad = makeCity({
      id: 'kotor',
      destinationArea: 'balkans',
      transportModes: ['flight', 'bus'],
    });
    expect(defaultTripOptions(abroad, {}).transport).toBe('flight');
  });

  it('keeps a changed option only if the city offers it', () => {
    const groundOnly = makeCity({ id: 'ayder', transportModes: ['bus'] });
    expect(resolveTripOptions(groundOnly, {}, { transport: 'flight', stay: 'luxury' })).toEqual({
      travelers: 2,
      stay: 'luxury',
      transport: 'ground',
    });
  });
});

describe('calculateTripCost', () => {
  it('adds travel, rooms and daily spending for the group', () => {
    // 2 days = 1 night; 2 people share 1 room at the 4.000 average.
    expect(
      calculateTripCost(city, { travelers: 2, stay: 'boutique', transport: 'flight' }, 2),
    ).toEqual({
      travel: 10400,
      stay: 4000,
      spending: 8000,
      total: 22400,
      perPerson: 11200,
      days: 2,
      nights: 1,
      rooms: 1,
    });
  });

  it('changes live with every option', () => {
    const base = { travelers: 2, stay: 'boutique', transport: 'flight' } as const;
    const total = (changes: object) => calculateTripCost(city, { ...base, ...changes }, 2)?.total;
    expect(total({ transport: 'ground' })).toBeLessThan(total({}) ?? 0);
    expect(total({ stay: 'luxury' })).toBeGreaterThan(total({}) ?? 0);
    expect(total({ stay: 'economy' })).toBeLessThan(total({}) ?? 0);
    // A third person needs a second room.
    expect(calculateTripCost(city, { ...base, travelers: 3 }, 2)?.rooms).toBe(2);
  });

  it('prices the room from the daily cost when the city has no stays', () => {
    const noStays = makeCity({
      id: 'x',
      tripCost: { currency: 'TRY', travelPerPerson: 0, dailyPerPerson: 2000 },
    });
    expect(
      calculateTripCost(noStays, { travelers: 1, stay: 'boutique', transport: 'ground' }, 3)?.stay,
    ).toBe(4000);
  });

  it('has no estimate for a city without a price', () => {
    expect(
      calculateTripCost(
        makeCity({ id: 'x' }),
        { travelers: 1, stay: 'boutique', transport: 'ground' },
        2,
      ),
    ).toBeNull();
  });
});

describe('budgetFit', () => {
  it('says what is left, what is over, or that there is no budget', () => {
    expect(budgetFit(8000, 10000)).toEqual({ kind: 'fits', remaining: 2000, share: 0.8 });
    expect(budgetFit(12000, 10000)).toEqual({ kind: 'over', excess: 2000, share: 1.2 });
    expect(budgetFit(12000, undefined)).toEqual({ kind: 'none' });
  });
});
