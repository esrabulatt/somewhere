import {
  clampViewLatitude,
  dragToDegrees,
  nearestLongitude,
  project,
  wrapLongitude,
} from '../index';

const view = { latitude: 0, longitude: 0 };

describe('globe projection', () => {
  it('puts the view centre in the middle, facing the viewer', () => {
    expect(project(0, 0, view, 100)).toEqual({ x: 0, y: -0, depth: 1 });
    const turkey = project(39, 35, { latitude: 39, longitude: 35 }, 100);
    expect(turkey.x).toBeCloseTo(0);
    expect(turkey.y).toBeCloseTo(0);
    expect(turkey.depth).toBeCloseTo(1);
  });

  it('draws east to the right, north up, and the far side behind', () => {
    expect(project(0, 90, view, 100).x).toBeCloseTo(100);
    expect(project(90, 0, view, 100).y).toBeCloseTo(-100);
    expect(project(0, 180, view, 100).depth).toBeCloseTo(-1);
  });

  it('turns the short way round and keeps the tilt in range', () => {
    expect(wrapLongitude(190)).toBe(-170);
    expect(wrapLongitude(-180)).toBe(-180);
    expect(nearestLongitude(170, -170)).toBe(190);
    expect(nearestLongitude(-30, 35)).toBe(35);
    expect(clampViewLatitude(80)).toBe(60);
    expect(clampViewLatitude(-80)).toBe(-60);
  });

  it('turns a drag into degrees of rotation', () => {
    expect(dragToDegrees(Math.PI * 50, 100)).toBeCloseTo(90);
    expect(dragToDegrees(10, 0)).toBe(0);
  });
});
