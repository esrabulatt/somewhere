/**
 * How long the way between two places takes, worked out from their coordinates. Rough on
 * purpose, until a routing service answers for real roads. Where the drive on an empty road is
 * known, that is used instead of the car's speeds.
 */
export const TRAVEL_CONFIG = {
  /** How much longer the way is than a straight line. */
  detour: { walk: 1.25, bike: 1.3, car: 1.35 },
  walkKmPerHour: 4.8,
  bikeKmPerHour: 15,
  /** A drive starts in town and speeds up: each stretch of road (km) at its own speed. */
  carStretches: [
    { km: 5, kmPerHour: 20 },
    { km: 15, kmPerHour: 40 },
    { km: Infinity, kmPerHour: 60 },
  ],
  /** How much longer a known drive takes than on an empty road. */
  roadDelay: 1.15,
  /** Getting to the car and parking it. */
  carExtraMinutes: 3,
  /** Longer than this, nobody walks or cycles there on a trip. */
  maxMinutes: { walk: 180, bike: 180 },
  /** So near that only walking makes sense. */
  nextDoorMinutes: 3,
  /** Two places up the same line, or on the same island, are this close (km). */
  sameSpotKm: 1,
  /** Times above this are rounded to five minutes, so they do not look exact. */
  exactUpToMinutes: 10,
} as const;
