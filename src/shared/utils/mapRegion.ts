import type { LatLng, MapRegion } from '@/shared/types';

/** Extra room around the outermost points, as a multiple of their span. */
const PADDING_FACTOR = 1.6;
/** Smallest span (≈ 2 km), so a single point is not shown at street-corner zoom. */
const MIN_DELTA = 0.02;

/** The region that shows every point with some margin. `points` must not be empty. */
export function regionForPoints(points: readonly [LatLng, ...LatLng[]]): MapRegion {
  const latitudes = points.map((point) => point.latitude);
  const longitudes = points.map((point) => point.longitude);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);
  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    latitudeDelta: Math.max((maxLat - minLat) * PADDING_FACTOR, MIN_DELTA),
    longitudeDelta: Math.max((maxLng - minLng) * PADDING_FACTOR, MIN_DELTA),
  };
}
