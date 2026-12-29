import type { PlanEdits } from './itinerary';
import type { Route, RouteStop } from '@/data';

/** A day of the trip; a free one has no title and no stops. */
export type TripDay = { dayNumber: number; titleKey: string | null; stops: RouteStop[] };

type SourceDay = Omit<TripDay, 'dayNumber'>;

/** How a stop is known outside its own route, whose stop ids are only unique within it. */
export function stopKey(route: Route, stop: RouteStop): string {
  return `${route.id}/${stop.id}`;
}

function takeBusiest(days: SourceDay[]): SourceDay | undefined {
  const most = Math.max(...days.map((day) => day.stops.length));
  const index = days.findIndex((day) => day.stops.length === most);
  return most > 0 ? days.splice(index, 1)[0] : undefined;
}

/**
 * The route made as long as the trip, so that the plan and the budget count the same days.
 * A longer trip goes on with days of the city's other routes, leaving out places already
 * planned; when those run out, the days left are free. A shorter one takes the first days.
 */
export function buildTripDays(
  route: Route,
  otherRoutes: readonly Route[],
  length: number,
  dayOrder: PlanEdits['dayOrder'] = {},
): TripDay[] {
  /** Whether the user has put this stop in another day, where it stays. */
  const isMoved = (key: string, dayNumber: number) =>
    Object.entries(dayOrder).some(
      ([day, keys]) => Number(day) !== dayNumber && Number(day) <= length && keys.includes(key),
    );
  const days: TripDay[] = route.days.slice(0, length).map((day) => ({
    ...day,
    stops: day.stops.filter((stop) => !isMoved(stopKey(route, stop), day.dayNumber)),
  }));
  const names = new Set(route.days.flatMap((day) => day.stops.map((stop) => stop.name)));
  let spare: SourceDay[] = otherRoutes.flatMap((other) =>
    other.days.map(({ titleKey, stops }) => ({
      titleKey,
      stops: stops.map((stop) => ({ ...stop, id: stopKey(other, stop) })),
    })),
  );
  while (days.length < length) {
    const dayNumber = days.length + 1;
    spare = spare.map((day) => ({
      ...day,
      stops: day.stops.filter(({ id, name }) => !names.has(name) && !isMoved(id, dayNumber)),
    }));
    const next = takeBusiest(spare);
    next?.stops.forEach((stop) => names.add(stop.name));
    days.push({ dayNumber, titleKey: next?.titleKey ?? null, stops: next?.stops ?? [] });
  }
  return days;
}
