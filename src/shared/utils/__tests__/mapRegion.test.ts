import { regionForPoints } from '@/shared/utils';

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
