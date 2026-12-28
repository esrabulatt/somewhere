/** Where the globe looks: the point at its centre, in degrees. */
export type GlobeView = { latitude: number; longitude: number };

/** A point on the drawn globe: `depth` is 1 at the centre, 0 on the rim, below 0 behind. */
export type ProjectedPoint = { x: number; y: number; depth: number };

const RADIANS = Math.PI / 180;

/** The view can tilt only this far, so the poles never swing to the centre. */
export const MAX_VIEW_LATITUDE = 60;

/** Orthographic projection of a point onto a globe of `radius` centred at (0, 0). */
export function project(
  latitude: number,
  longitude: number,
  view: GlobeView,
  radius: number,
): ProjectedPoint {
  'worklet';
  const phi = latitude * RADIANS;
  const phi0 = view.latitude * RADIANS;
  const lambda = (longitude - view.longitude) * RADIANS;
  const cosPhi = Math.cos(phi);
  const depth = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * cosPhi * Math.cos(lambda);
  return {
    x: radius * cosPhi * Math.sin(lambda),
    y: -radius * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * cosPhi * Math.cos(lambda)),
    depth,
  };
}

/** Longitude in [-180, 180). */
export function wrapLongitude(longitude: number): number {
  'worklet';
  return ((((longitude + 180) % 360) + 360) % 360) - 180;
}

/** The longitude to animate to so the globe turns the short way round. */
export function nearestLongitude(from: number, to: number): number {
  'worklet';
  return from + wrapLongitude(to - from);
}

export function clampViewLatitude(latitude: number): number {
  'worklet';
  return Math.min(Math.max(latitude, -MAX_VIEW_LATITUDE), MAX_VIEW_LATITUDE);
}

/** Degrees of longitude a horizontal drag of `distance` points turns a globe of `radius`. */
export function dragToDegrees(distance: number, radius: number): number {
  'worklet';
  return radius === 0 ? 0 : distance / radius / RADIANS;
}
