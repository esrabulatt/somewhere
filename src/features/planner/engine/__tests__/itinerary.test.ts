import { firstOf, validRoute } from '@/test';

import {
  addableStops,
  buildItinerary,
  buildTripDays,
  dayPartOf,
  moveStop,
  plannedStops,
  removedStops,
} from '../index';

import type { PlannedDay } from '../index';
import type { Route, RouteStop } from '@/data';

const stop = (id: string, time?: string): RouteStop => ({
  id,
  name: id,
  durationMinutes: 60,
  coordinates: { latitude: 0, longitude: 0 },
  ...(time !== undefined && { time }),
});

const route: Route = {
  ...validRoute,
  durationDays: 3,
  days: [
    {
      dayNumber: 1,
      titleKey: 'r.d1',
      stops: [stop('d1-s1', '09:00'), stop('d1-s2', '13:30'), stop('d1-s3', '19:00')],
    },
    { dayNumber: 2, titleKey: 'r.d2', stops: [stop('d2-s1', '10:00'), stop('d2-s2', '17:00')] },
    { dayNumber: 3, titleKey: 'r.d3', stops: [stop('d3-s1', '10:00')] },
  ],
};

const keys = (days: readonly PlannedDay[]) => plannedStops(days).map(({ key }) => key);

describe('itinerary', () => {
  it('puts stops in the morning, at noon or in the evening by their time', () => {
    expect(dayPartOf(stop('a', '11:59'), 0, 1)).toBe('morning');
    expect(dayPartOf(stop('a', '12:00'), 0, 1)).toBe('noon');
    expect(dayPartOf(stop('a', '17:00'), 0, 1)).toBe('evening');
  });

  it('places untimed stops by their order in the day', () => {
    expect(dayPartOf(stop('a'), 0, 3)).toBe('morning');
    expect(dayPartOf(stop('a'), 1, 3)).toBe('noon');
    expect(dayPartOf(stop('a'), 2, 3)).toBe('evening');
  });

  it('plans every day and leaves out removed stops', () => {
    const days = buildItinerary(route.days, { removedStopIds: ['d1-s2'], dayOrder: {} });
    expect(days).toHaveLength(3);
    expect(days[0]?.parts.map((item) => item.part)).toEqual(['morning', 'noon', 'evening']);
    expect(days[0]?.parts[1]?.stops).toEqual([]);
    expect(days[1]?.parts[2]?.stops.map((item) => item.id)).toEqual(['d2-s2']);
    expect(keys(days)).toEqual(['d1-s1', 'd1-s3', 'd2-s1', 'd2-s2', 'd3-s1']);
    expect(removedStops(route.days, ['d1-s2']).map((item) => item.id)).toEqual(['d1-s2']);
  });
});

describe('changing the plan', () => {
  const other: Route = {
    ...route,
    id: 'other',
    days: [
      {
        dayNumber: 1,
        titleKey: 'o.d1',
        stops: [stop('museum', '09:00'), stop('d1-s1', '10:00'), stop('harbour')],
      },
      { dayNumber: 2, titleKey: 'o.d2', stops: [{ ...stop('again'), name: 'museum' }] },
    ],
  };
  const plan = (order: string[], removedStopIds: string[] = []) =>
    buildItinerary(route.days, { removedStopIds, dayOrder: { 1: order } }, [other]).slice(0, 1);
  const firstDay = (days: PlannedDay[]) => firstOf(days);

  it('gives the hours of the day to the stops in their new order', () => {
    const days = plan(['d1-s3', 'd1-s1', 'd1-s2']);
    expect(plannedStops(days).map(({ key, time }) => [key, time])).toEqual([
      ['d1-s3', '09:00'],
      ['d1-s1', '13:30'],
      ['d1-s2', '19:00'],
    ]);
  });

  it('shows added stops without an hour, in the part of the stop before them', () => {
    const days = plan(['other/harbour', 'd1-s1', 'd1-s2', 'other/museum', 'gone/place']);
    expect(keys(days)).toEqual(['other/harbour', 'd1-s1', 'd1-s2', 'other/museum', 'd1-s3']);
    const [morning, noon] = firstDay(days).parts;
    expect(morning?.stops[0]).toMatchObject({ key: 'other/harbour', isAdded: true });
    expect(noon?.stops[1]).not.toHaveProperty('time');
  });

  it('offers places of other routes once, and only those not planned', () => {
    const offered = (days: PlannedDay[]) =>
      addableStops(route.days, [other], days).map(({ key }) => key);
    expect(offered(plan([]))).toEqual(['other/museum', 'other/harbour']);
    expect(offered(plan(['other/museum']))).toEqual(['other/harbour']);
  });

  it('moves a stop past its visible neighbour and stops at the ends', () => {
    const day = firstDay(plan(['d1-s1', 'd1-s2', 'd1-s3'], ['d1-s2']));
    expect(moveStop(day, 'd1-s1', 1)).toEqual(['d1-s3', 'd1-s2', 'd1-s1']);
    expect(moveStop(day, 'd1-s1', -1)).toEqual(['d1-s1', 'd1-s2', 'd1-s3']);
    expect(moveStop(day, 'd1-s3', 1)).toEqual(['d1-s1', 'd1-s2', 'd1-s3']);
  });

  it('puts an added stop in the morning when every other stop is out', () => {
    const days = plan(['other/museum'], ['d1-s1', 'd1-s2', 'd1-s3']);
    expect(firstDay(days).parts[0]?.stops.map(({ key }) => key)).toEqual(['other/museum']);
  });
});

describe('fitting the route to the trip', () => {
  const other: Route = {
    ...route,
    id: 'other',
    days: [
      { dayNumber: 1, titleKey: 'o.d1', stops: [stop('d1-s1', '09:00'), stop('museum', '11:00')] },
      { dayNumber: 2, titleKey: 'o.d2', stops: [stop('park', '10:00'), stop('harbour', '15:00')] },
    ],
  };
  const ids = (length: number, dayOrder = {}) =>
    buildTripDays(route, [other], length, dayOrder).map((day) => day.stops.map(({ id }) => id));

  it('has exactly as many days as the trip', () => {
    for (const length of [1, 2, 3, 4, 5, 7]) {
      const days = buildTripDays(route, [other], length);
      expect(days.map((day) => day.dayNumber)).toEqual(
        Array.from({ length }, (_, index) => index + 1),
      );
    }
  });

  it('goes on with the fullest days of other routes, without repeating a place', () => {
    expect(ids(5).slice(3)).toEqual([['other/park', 'other/harbour'], ['other/museum']]);
  });

  it('leaves the days free once the city has no more places', () => {
    expect(buildTripDays(route, [other], 6).at(-1)).toEqual({
      dayNumber: 6,
      titleKey: null,
      stops: [],
    });
  });

  it('keeps a stop only where the user put it', () => {
    expect(ids(5, { 1: ['other/park'] }).slice(3)).toEqual([['other/museum'], ['other/harbour']]);
    expect(ids(4, { 4: ['other/harbour', 'other/park'] })[3]).toEqual([
      'other/park',
      'other/harbour',
    ]);
    expect(ids(3, { 1: [`${route.id}/d3-s1`] })[2]).toEqual([]);
  });

  it('takes out a stop of a later day and offers it back', () => {
    const days = buildTripDays(route, [other], 4);
    const edits = { removedStopIds: ['other/park'], dayOrder: { 4: ['other/park'] } };
    const planned = buildItinerary(days, edits, [route, other]);
    expect(keys(planned)).not.toContain('other/park');
    expect(removedStops(days, edits.removedStopIds).map(({ id }) => id)).toEqual(['other/park']);
    expect(addableStops(days, [route, other], planned).map(({ key }) => key)).toEqual([
      'other/museum',
    ]);
  });
});
