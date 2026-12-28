import { at } from './helpers';

import type { RouteInput, RouteStopInput } from '@/data/schemas';

/** Stop ids (`d<day>-s<n>`) and content keys are derived, so drafts only hold the facts. */
type StopDraft = Omit<RouteStopInput, 'id' | 'noteKey'> & { hasNote?: true };

export function route(
  id: string,
  cityId: string,
  primaryVibe: string,
  days: StopDraft[][],
): RouteInput {
  return {
    id,
    cityId,
    titleKey: `routes.${id}.title`,
    primaryVibe,
    durationDays: days.length,
    days: days.map((stops, dayIndex) => ({
      dayNumber: dayIndex + 1,
      titleKey: `routes.${id}.days.${dayIndex + 1}`,
      stops: stops.map(({ hasNote, ...stop }, stopIndex) => {
        const stopId = `d${dayIndex + 1}-s${stopIndex + 1}`;
        return hasNote
          ? { ...stop, id: stopId, noteKey: `routes.${id}.notes.${stopId}` }
          : { ...stop, id: stopId };
      }),
    })),
  };
}

/** Shorthand for a stop with a time. */
export function stop(
  name: string,
  time: string,
  durationMinutes: number,
  [lat, lng]: [number, number],
  extra: Pick<StopDraft, 'experienceId' | 'hasNote'> = {},
): StopDraft {
  return { name, time, durationMinutes, coordinates: at(lat, lng), ...extra };
}
