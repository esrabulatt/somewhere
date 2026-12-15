import { PLANNER_CONFIG } from './config';

import type { Route, RouteStop } from '@/data';

export const DAY_PARTS = ['morning', 'noon', 'evening'] as const;
export type DayPart = (typeof DAY_PARTS)[number];

export type PlannedDay = {
  dayNumber: number;
  titleKey: string;
  /** Morning, afternoon and evening in that order, each with the stops still planned. */
  parts: { part: DayPart; stops: RouteStop[] }[];
};

/** Morning, noon or evening by the stop's time; untimed stops go by their place in the day. */
export function dayPartOf(stop: RouteStop, index: number, count: number): DayPart {
  const hour = stop.time === undefined ? null : Number(stop.time.slice(0, 2));
  if (hour === null) {
    const position = count <= 1 ? 0 : index / (count - 1);
    return position < 1 / 3 ? 'morning' : position < 2 / 3 ? 'noon' : 'evening';
  }
  if (hour < PLANNER_CONFIG.noonFromHour) {
    return 'morning';
  }
  return hour < PLANNER_CONFIG.eveningFromHour ? 'noon' : 'evening';
}

function planDays(route: Route) {
  return route.days.slice(0, PLANNER_CONFIG.maxPlanDays);
}

/** The first days of the route split into parts of the day, without the removed stops. */
export function buildItinerary(route: Route, removedStopIds: readonly string[]): PlannedDay[] {
  return planDays(route).map((day) => {
    const kept = day.stops
      .map((stop, index) => ({ stop, part: dayPartOf(stop, index, day.stops.length) }))
      .filter(({ stop }) => !removedStopIds.includes(stop.id));
    const parts = DAY_PARTS.map((part) => ({
      part,
      stops: kept.filter((item) => item.part === part).map((item) => item.stop),
    }));
    return { dayNumber: day.dayNumber, titleKey: day.titleKey, parts };
  });
}

/** Stops the user took out, in route order, so they can be put back. */
export function removedStops(route: Route, removedStopIds: readonly string[]): RouteStop[] {
  return planDays(route).flatMap((day) =>
    day.stops.filter((stop) => removedStopIds.includes(stop.id)),
  );
}

/** Every stop of the plan in order (for the summary and sharing). */
export function plannedStops(days: readonly PlannedDay[]): RouteStop[] {
  return days.flatMap((day) => day.parts.flatMap((part) => part.stops));
}
