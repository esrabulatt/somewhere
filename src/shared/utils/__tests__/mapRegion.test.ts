import { MAX_CENTRED_DELTA, regionAround, regionForPoints } from '@/shared/utils';

describe('regionForPoints', () => {
  it('centres on the points and pads their span', () => {
    const region = regionForPoints([
      { latitude: 36.1, longitude: 29.6 },
      { latitude: 36.3, longitude: 29.4 },
    ]);
    expect(region.latitude).toBeCloseTo(36.2);
    expect(region.longitude).toBeCloseTo(29.5);
    expect(region.latitudeDelta).toBeCloseTo(0.32);
    expect(region.longitudeDelta).toBeCloseTo(0.32);
  });

  it('keeps a minimum zoom for a single point', () => {
    expect(regionForPoints([{ latitude: 41, longitude: 29 }])).toEqual({
      latitude: 41,
      longitude: 29,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    });
  });
});

describe('regionAround', () => {
  const centre = { latitude: 38.64, longitude: 34.83 };

  it('stays centred on the city and zooms to the nearby points', () => {
    const region = regionAround(centre, [{ latitude: 38.69, longitude: 34.85 }]);
    expect(region.latitude).toBe(38.64);
    expect(region.longitude).toBe(34.83);
    expect(region.latitudeDelta).toBeCloseTo(0.16);
  });

  it('never zooms out past city level for a far-off point', () => {
    const region = regionAround(centre, [{ latitude: 38.37, longitude: 34.73 }]);
    expect(region.latitudeDelta).toBe(MAX_CENTRED_DELTA);
  });

  it('keeps the minimum zoom with no points', () => {
    expect(regionAround(centre, []).latitudeDelta).toBe(0.02);
  });
});
