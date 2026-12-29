import { z } from 'zod';

import { contentKeySchema, coordinatesSchema, idSchema, placeAccessSchema } from './common.schema';

import type { DataIssue } from './issues';

const TIME_OF_DAY = /^([01]\d|2[0-3]):[0-5]\d$/;

export const routeStopSchema = z.object({
  id: idSchema,
  /** Local place name as it appears on maps; not translated. */
  name: z.string().trim().min(1),
  /** 'HH:mm', 24-hour clock. */
  time: z.string().regex(TIME_OF_DAY).optional(),
  durationMinutes: z.int().positive(),
  coordinates: coordinatesSchema,
  access: placeAccessSchema.optional(),
  /** Practical note such as how to get there. */
  noteKey: contentKeySchema.optional(),
  experienceId: idSchema.optional(),
});

export const routeDaySchema = z.object({
  dayNumber: z.int().positive(),
  titleKey: contentKeySchema,
  stops: z.array(routeStopSchema).min(1),
});

const routeShapeSchema = z.object({
  id: idSchema,
  cityId: idSchema,
  titleKey: contentKeySchema,
  primaryVibe: idSchema,
  durationDays: z.int().positive(),
  days: z.array(routeDaySchema).min(1),
});

type RouteShape = z.infer<typeof routeShapeSchema>;

/** Days numbered 1..n matching durationDays, unique stop ids, stop times in order. */
export function findRouteShapeIssues(route: RouteShape): DataIssue[] {
  const issues: DataIssue[] = [];
  if (route.days.length !== route.durationDays) {
    issues.push({ path: ['durationDays'], message: 'durationDays must equal the number of days' });
  }
  const seenStopIds = new Set<string>();
  route.days.forEach((day, dayIndex) => {
    if (day.dayNumber !== dayIndex + 1) {
      issues.push({ path: ['days', dayIndex, 'dayNumber'], message: 'Days must be numbered 1..n' });
    }
    let previousTime = '';
    day.stops.forEach((stop, stopIndex) => {
      const path = ['days', dayIndex, 'stops', stopIndex];
      if (seenStopIds.has(stop.id)) {
        issues.push({ path: [...path, 'id'], message: `Duplicate stop id "${stop.id}"` });
      }
      seenStopIds.add(stop.id);
      if (stop.time !== undefined) {
        if (stop.time < previousTime) {
          issues.push({ path: [...path, 'time'], message: 'Stop times must not go backwards' });
        }
        previousTime = stop.time;
      }
    });
  });
  return issues;
}

export const routeSchema = routeShapeSchema.superRefine((route, ctx) => {
  for (const issue of findRouteShapeIssues(route)) {
    ctx.addIssue({ code: 'custom', path: issue.path, message: issue.message });
  }
});

export type Route = z.infer<typeof routeSchema>;
export type RouteInput = z.input<typeof routeSchema>;
export type RouteDay = z.infer<typeof routeDaySchema>;
export type RouteStop = z.infer<typeof routeStopSchema>;
export type RouteStopInput = z.input<typeof routeStopSchema>;
