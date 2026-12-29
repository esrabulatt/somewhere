import { TRAVEL_CONFIG } from './config';

import type { Coordinates, PlaceAccess } from '@/data';

export const TRAVEL_MODES = ['walk', 'bike', 'car'] as const;
export type TravelMode = (typeof TRAVEL_MODES)[number];

/** A place as far as getting there goes. */
export type TravelPlace = { coordinates: Coordinates; access?: PlaceAccess | undefined };

export type TravelLeg =
  /** Minutes for each way that makes sense, quickest to set off first. */
  | { kind: 'times'; times: { mode: TravelMode; minutes: number }[] }
  /** No road goes there: a boat, train or cable car does. */
  | { kind: 'transit'; by: Exclude<PlaceAccess, 'foot'> };

const EARTH_DIAMETER_KM = 12_742;
const MINUTES_PER_HOUR = 60;
const ROUND_TO_MINUTES = 5;

function radians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/** Straight-line distance (haversine). */
export function distanceKm(from: Coordinates, to: Coordinates): number {
  const across = Math.sin(radians(to.latitude - from.latitude) / 2) ** 2;
  const along =
    Math.cos(radians(from.latitude)) *
    Math.cos(radians(to.latitude)) *
    Math.sin(radians(to.longitude - from.longitude) / 2) ** 2;
  return EARTH_DIAMETER_KM * Math.asin(Math.sqrt(across + along));
}

function driveMinutes(roadKm: number): number {
  let left = roadKm;
  let minutes: number = TRAVEL_CONFIG.carExtraMinutes;
  for (const { km, kmPerHour } of TRAVEL_CONFIG.carStretches) {
    const driven = Math.min(left, km);
    minutes += (driven / kmPerHour) * MINUTES_PER_HOUR;
    left -= driven;
  }
  return minutes;
}

function rounded(minutes: number): number {
  return minutes <= TRAVEL_CONFIG.exactUpToMinutes
    ? Math.max(1, Math.round(minutes))
    : Math.round(minutes / ROUND_TO_MINUTES) * ROUND_TO_MINUTES;
}

function minutesBy(mode: TravelMode, km: number, roadMinutes?: number): number {
  const roadKm = km * TRAVEL_CONFIG.detour[mode];
  switch (mode) {
    case 'walk':
      return rounded((roadKm / TRAVEL_CONFIG.walkKmPerHour) * MINUTES_PER_HOUR);
    case 'bike':
      return rounded((roadKm / TRAVEL_CONFIG.bikeKmPerHour) * MINUTES_PER_HOUR);
    case 'car':
      return rounded(
        roadMinutes === undefined
          ? driveMinutes(roadKm)
          : roadMinutes * TRAVEL_CONFIG.roadDelay + TRAVEL_CONFIG.carExtraMinutes,
      );
  }
}

function legByMode(km: number, modes: readonly TravelMode[], roadMinutes?: number): TravelLeg {
  return {
    kind: 'times',
    times: modes.map((mode) => ({ mode, minutes: minutesBy(mode, km, roadMinutes) })),
  };
}

/**
 * How to get from one place to the next, and roughly how long each way takes. `roadMinutes` is
 * the drive on an empty road, when it is known.
 */
export function travelLeg(from: TravelPlace, to: TravelPlace, roadMinutes?: number): TravelLeg {
  const km = distanceKm(from.coordinates, to.coordinates);
  const walk = minutesBy('walk', km);
  const isSameSpot = from.access === to.access && km <= TRAVEL_CONFIG.sameSpotKm;
  const access = [to.access, from.access];
  const isWalkable = walk <= TRAVEL_CONFIG.maxMinutes.walk;

  if (access.includes('boat') && !isSameSpot) {
    return { kind: 'transit', by: 'boat' };
  }
  if (access.includes('foot') && isWalkable) {
    return legByMode(km, ['walk']);
  }
  const line = access.find((item) => item === 'rail' || item === 'cable-car');
  if (line !== undefined && !isSameSpot) {
    return { kind: 'transit', by: line };
  }
  if (walk <= TRAVEL_CONFIG.nextDoorMinutes || (isSameSpot && to.access !== undefined)) {
    return legByMode(km, ['walk']);
  }
  const canCycle = minutesBy('bike', km) <= TRAVEL_CONFIG.maxMinutes.bike;
  return legByMode(
    km,
    [...(isWalkable ? (['walk'] as const) : []), ...(canCycle ? (['bike'] as const) : []), 'car'],
    roadMinutes,
  );
}
