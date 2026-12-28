import type { GlobeView } from './projection';

const RADIANS = Math.PI / 180;

/** A direction as a unit vector in the globe's own frame (x to 0°, z to the north pole). */
export type LightVector = readonly [number, number, number];

/**
 * Where the light comes from as the viewer sees it: right, up and towards the viewer. It
 * stands behind the globe on the upper left, so the viewer always looks at the night side,
 * with its city lights, and a bright edge on the left.
 */
const FROM_VIEWER = { right: -0.62, up: 0.3, towards: -0.725 } as const;

/** The light's direction on the globe for a view: it stays put while the globe turns. */
export function lightVector(view: GlobeView): LightVector {
  'worklet';
  const phi = view.latitude * RADIANS;
  const lambda = view.longitude * RADIANS;
  const { right, up, towards } = FROM_VIEWER;
  const outward = towards * Math.cos(phi) - up * Math.sin(phi);
  return [
    outward * Math.cos(lambda) - right * Math.sin(lambda),
    outward * Math.sin(lambda) + right * Math.cos(lambda),
    towards * Math.sin(phi) + up * Math.cos(phi),
  ];
}
