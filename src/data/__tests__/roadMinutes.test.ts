import { roadMinutes } from '@/data';
import { mockDataset } from '@/data/mock';
import { ROAD_TIMES } from '@/data/mock/roadTimes';

const known = new Set(
  [
    ...mockDataset.cities,
    ...mockDataset.experiences,
    ...mockDataset.routes.flatMap(({ days }) => days.flatMap((day) => day.stops)),
  ].map(({ coordinates }) => `${coordinates.latitude},${coordinates.longitude}`),
);

describe('roadMinutes', () => {
  it('knows the drive both ways, and nothing about other places', () => {
    const centre = { latitude: 36.2019, longitude: 29.6377 };
    const kaputas = { latitude: 36.229, longitude: 29.4497 };
    expect(roadMinutes(centre, kaputas)).toBe(18);
    expect(roadMinutes(kaputas, centre)).toBe(18);
    expect(roadMinutes(centre, { latitude: 0, longitude: 0 })).toBeUndefined();
  });

  it('only lists places of the catalogue', () => {
    const listed = Object.values(ROAD_TIMES).flatMap(({ places }) => places.map(String));
    expect(listed.filter((place) => !known.has(place))).toEqual([]);
  });

  it('has a time for every pair of a city', () => {
    for (const { places, minutes } of Object.values(ROAD_TIMES)) {
      expect(minutes.map((row) => row.length)).toEqual(places.map((_, index) => index));
    }
  });
});
