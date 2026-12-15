import { validRoute } from '@/test';

import { buildItinerary, dayPartOf, plannedStops, removedStops } from '../index';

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

  it('plans the first two days and leaves out removed stops', () => {
    const days = buildItinerary(route, ['d1-s2']);
    expect(days).toHaveLength(2);
    expect(days[0]?.parts[0]?.stops.map((item) => item.id)).toEqual(['d1-s1']);
    expect(days[0]?.parts.map((item) => item.part)).toEqual(['morning', 'noon', 'evening']);
    expect(days[0]?.parts[1]?.stops).toEqual([]);
    expect(days[1]?.parts[2]?.stops.map((item) => item.id)).toEqual(['d2-s2']);
    expect(plannedStops(days).map((item) => item.id)).toEqual(['d1-s1', 'd1-s3', 'd2-s1', 'd2-s2']);
    expect(removedStops(route, ['d1-s2', 'd3-s1']).map((item) => item.id)).toEqual(['d1-s2']);
  });
});
