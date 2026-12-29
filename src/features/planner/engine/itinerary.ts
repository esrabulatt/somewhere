import { PLANNER_CONFIG } from './config';
import { stopKey } from './tripRoute';

import type { TripDay } from './tripRoute';
import type { Route, RouteStop } from '@/data';

export const DAY_PARTS = ['morning', 'noon', 'evening'] as const;
export type DayPart = (typeof DAY_PARTS)[number];

export type PlannedStop = RouteStop & {
  /** The stop's id, or `route/stop` for one added from another route of the city. */
  key: string;
  isAdded: boolean;
};

export type PlannedDay = {
  dayNumber: number;
  /** Null for a free day. */
  titleKey: string | null;
  /** Morning, afternoon and evening in that order, each with the stops still planned. */
  parts: { part: DayPart; stops: PlannedStop[] }[];
  /** Keys of every stop of the day in the user's order, the removed ones included. */
  order: string[];
};

/** How the user changed the plan, as the journey store keeps it. */
export type PlanEdits = {
  removedStopIds: readonly string[];
  /** Stop keys per day number, only for days that were changed. */
  dayOrder: Readonly<Record<string, readonly string[]>>;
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

/** Every stop of these routes, ready to be added to a plan. */
function stopsOf(routes: readonly Route[]): PlannedStop[] {
  return routes.flatMap((route) =>
    route.days.flatMap((day) =>
      day.stops.map((stop) => ({ ...stop, key: stopKey(route, stop), isAdded: true })),
    ),
  );
}

function orderOf(day: TripDay, { dayOrder }: PlanEdits): string[] {
  const own = day.stops.map((stop) => stop.id);
  const saved = dayOrder[day.dayNumber] ?? [];
  return [...saved, ...own.filter((id) => !saved.includes(id))];
}

/**
 * Hours belong to the day, not to a place: when stops change order, the first one takes the
 * first hour. Added stops show no hour, since none was planned for them.
 */
function planDay(day: TripDay, edits: PlanEdits, added: readonly PlannedStop[]): PlannedDay {
  const own = day.stops
    .map((stop, index) => ({ stop, part: dayPartOf(stop, index, day.stops.length) }))
    .filter(({ stop }) => !edits.removedStopIds.includes(stop.id));
  const order = orderOf(day, edits);
  const slots = own.map(({ stop, part }) => ({ time: stop.time, part }));
  let part: DayPart = slots[0]?.part ?? 'morning';
  const planned = order.flatMap((key) => {
    const ownStop = own.find(({ stop }) => stop.id === key)?.stop;
    if (ownStop === undefined) {
      const isTakenOut = day.stops.some((stop) => stop.id === key);
      return added
        .filter((stop) => !isTakenOut && stop.key === key)
        .map(({ time: _time, ...stop }) => ({ part, stop }));
    }
    const { time: _time, ...rest } = ownStop;
    const slot = slots.shift();
    part = slot?.part ?? part;
    const time = slot?.time;
    return [{ part, stop: { ...rest, ...(time !== undefined && { time }), key, isAdded: false } }];
  });
  return {
    dayNumber: day.dayNumber,
    titleKey: day.titleKey,
    order,
    parts: DAY_PARTS.map((name) => ({
      part: name,
      stops: planned.filter((item) => item.part === name).map((item) => item.stop),
    })),
  };
}

/** The days of the trip split into parts, as the user changed them; stops come from `routes`. */
export function buildItinerary(
  days: readonly TripDay[],
  edits: PlanEdits,
  routes: readonly Route[] = [],
): PlannedDay[] {
  const added = stopsOf(routes);
  return days.map((day) => planDay(day, edits, added));
}

/** Stops the user took out, in the order of the trip, so they can be put back. */
export function removedStops(
  days: readonly TripDay[],
  removedStopIds: readonly string[],
): RouteStop[] {
  return days.flatMap((day) => day.stops.filter((stop) => removedStopIds.includes(stop.id)));
}

/** Every stop of the plan in order (for the summary and sharing). */
export function plannedStops(days: readonly PlannedDay[]): PlannedStop[] {
  return days.flatMap((day) => day.parts.flatMap((part) => part.stops));
}

/** Places of the city's routes that are not in this plan yet, each of them once. */
export function addableStops(
  days: readonly TripDay[],
  routes: readonly Route[],
  planned: readonly PlannedDay[],
): PlannedStop[] {
  const seen = new Set([
    ...days.flatMap((day) => day.stops.map((stop) => stop.name)),
    ...plannedStops(planned).map((stop) => stop.name),
  ]);
  return stopsOf(routes).filter((stop) => {
    const isNew = !seen.has(stop.name);
    seen.add(stop.name);
    return isNew;
  });
}

/** The day's new order after moving a stop one place earlier (-1) or later (1). */
export function moveStop(day: PlannedDay, key: string, step: -1 | 1): string[] {
  const visible = plannedStops([day]).map((stop) => stop.key);
  const neighbour = visible[visible.indexOf(key) + step];
  if (neighbour === undefined) {
    return day.order;
  }
  return day.order.map((item) => (item === key ? neighbour : item === neighbour ? key : item));
}
