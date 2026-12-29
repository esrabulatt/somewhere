import { ROAD_TIMES } from './mock/roadTimes';

import type { Coordinates } from './schemas';

function placeKey(latitude: number, longitude: number): string {
  return `${latitude},${longitude}`;
}

function byPair(): Map<string, number> {
  const pairs = new Map<string, number>();
  for (const { places, minutes } of Object.values(ROAD_TIMES)) {
    places.forEach(([latitude, longitude], row) => {
      places.slice(0, row).forEach(([otherLatitude, otherLongitude], column) => {
        const drive = minutes[row]?.[column];
        if (drive !== null && drive !== undefined) {
          const place = placeKey(latitude, longitude);
          const other = placeKey(otherLatitude, otherLongitude);
          pairs.set(`${place}|${other}`, drive);
          pairs.set(`${other}|${place}`, drive);
        }
      });
    });
  }
  return pairs;
}

const ROAD_MINUTES = byPair();

/**
 * Minutes by car on an empty road between two places of the catalogue, when that is known.
 * Stands in for a routing service on the backend.
 */
export function roadMinutes(from: Coordinates, to: Coordinates): number | undefined {
  return ROAD_MINUTES.get(
    `${placeKey(from.latitude, from.longitude)}|${placeKey(to.latitude, to.longitude)}`,
  );
}
