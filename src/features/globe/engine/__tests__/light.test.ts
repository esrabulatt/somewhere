import { lightVector } from '../light';
import { project } from '../projection';

const VIEWS = [
  { latitude: 0, longitude: 0 },
  { latitude: 28, longitude: 40 },
  { latitude: -35, longitude: -120 },
];

describe('lightVector', () => {
  it.each(VIEWS)('is a unit vector at $latitude, $longitude', (view) => {
    expect(Math.hypot(...lightVector(view))).toBeCloseTo(1, 2);
  });

  it.each(VIEWS)('stays behind the globe, up and to the left ($latitude, $longitude)', (view) => {
    const [x, y, z] = lightVector(view);
    const latitude = (Math.asin(z / Math.hypot(x, y, z)) * 180) / Math.PI;
    const longitude = (Math.atan2(y, x) * 180) / Math.PI;
    // Seen as a point of the globe, the place under the light is on its far side.
    const point = project(latitude, longitude, view, 1);
    expect(point.depth).toBeCloseTo(-0.725, 2);
    expect(point.x).toBeCloseTo(-0.62, 2);
    expect(point.y).toBeCloseTo(-0.3, 2);
  });
});
