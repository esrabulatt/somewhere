import type { LatLng, MapRegion } from '@/shared/types';

/** Extra room around the outermost points, as a multiple of their span. */
const PADDING_FACTOR = 1.6;
/** Smallest span (≈ 2 km), so a single point is not shown at street-corner zoom. */
const MIN_DELTA = 0.02;
/** Largest span around a fixed centre (≈ 25 km): a city view, never a region or the world. */
export const MAX_CENTRED_DELTA = 0.25;

function spanDelta(span: number) {
  return Math.max(span * PADDING_FACTOR, MIN_DELTA);
}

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
    latitudeDelta: spanDelta(maxLat - minLat),
    longitudeDelta: spanDelta(maxLng - minLng),
  };
}

/**
 * A region centred on `center` (a city), zoomed to the points around it but never wider than
 * `MAX_CENTRED_DELTA`: a far-off day trip is left off-screen rather than zooming out.
 */
export function regionAround(center: LatLng, points: readonly LatLng[]): MapRegion {
  const latReach = Math.max(
    0,
    ...points.map((point) => Math.abs(point.latitude - center.latitude)),
  );
  const lngReach = Math.max(
    0,
    ...points.map((point) => Math.abs(point.longitude - center.longitude)),
  );
  return {
    latitude: center.latitude,
    longitude: center.longitude,
    latitudeDelta: Math.min(spanDelta(latReach * 2), MAX_CENTRED_DELTA),
    longitudeDelta: Math.min(spanDelta(lngReach * 2), MAX_CENTRED_DELTA),
  };
}
