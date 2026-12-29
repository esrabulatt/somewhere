import { distanceKm, travelLeg } from '../index';

import type { TravelLeg, TravelPlace } from '../index';

/** One degree of latitude is about 111 km, so this is a place `km` north of the origin. */
const at = (km: number, access?: TravelPlace['access']): TravelPlace => ({
  coordinates: { latitude: km / 111.2, longitude: 0 },
  access,
});
const minutes = (leg: TravelLeg) =>
  leg.kind === 'times'
    ? Object.fromEntries(leg.times.map((item) => [item.mode, item.minutes]))
    : leg.by;

describe('distanceKm', () => {
  it('measures the straight line between two places', () => {
    const ayasofya = { latitude: 41.0086, longitude: 28.9802 };
    const galata = { latitude: 41.0256, longitude: 28.9741 };
    expect(distanceKm(ayasofya, galata)).toBeCloseTo(1.96, 1);
    expect(distanceKm(galata, galata)).toBe(0);
  });
});

describe('travelLeg', () => {
  it('estimates walking, cycling and driving', () => {
    expect(minutes(travelLeg(at(0), at(2)))).toEqual({ walk: 30, bike: 10, car: 10 });
    expect(minutes(travelLeg(at(0), at(6)))).toEqual({ walk: 95, bike: 30, car: 25 });
  });

  it('uses the known drive when there is one', () => {
    expect(minutes(travelLeg(at(0), at(17), 18))).toEqual({ bike: 90, car: 25 });
    expect(minutes(travelLeg(at(0), at(3, 'boat'), 18))).toBe('boat');
  });

  it('leaves out the ways nobody would take that far', () => {
    expect(minutes(travelLeg(at(0), at(21)))).toEqual({ bike: 110, car: 50 });
    expect(minutes(travelLeg(at(0), at(60)))).toEqual({ car: 100 });
  });

  it('only walks next door, and always takes at least a minute', () => {
    expect(minutes(travelLeg(at(0), at(0)))).toEqual({ walk: 1 });
    expect(minutes(travelLeg(at(0), at(0.1)))).toEqual({ walk: 2 });
  });

  it('gives no times where only a boat, train or cable car goes', () => {
    expect(minutes(travelLeg(at(0), at(3, 'boat')))).toBe('boat');
    expect(minutes(travelLeg(at(0, 'boat'), at(3)))).toBe('boat');
    expect(minutes(travelLeg(at(0, 'cable-car'), at(3, 'rail')))).toBe('rail');
    expect(minutes(travelLeg(at(0, 'foot'), at(3, 'boat')))).toBe('boat');
  });

  it('only walks where there are no cars, and between two places up the same line', () => {
    expect(minutes(travelLeg(at(0, 'foot'), at(1, 'foot')))).toEqual({ walk: 15 });
    expect(minutes(travelLeg(at(0, 'cable-car'), at(2, 'foot')))).toEqual({ walk: 30 });
    expect(minutes(travelLeg(at(0, 'cable-car'), at(0.9, 'cable-car')))).toEqual({ walk: 15 });
    expect(minutes(travelLeg(at(0, 'foot'), at(30)))).toEqual({ bike: 155, car: 60 });
  });
});
