import { mockDataset } from '@/data/mock';
import { DESTINATION_AREAS } from '@/data/schemas';
import { HOME_VIBE_IDS } from '@/shared/constants';

import { rankCities } from '../engine';

/** Every way to pick one, two or three experiences, in order. */
const PICKS = HOME_VIBE_IDS.flatMap((first) => [
  [first],
  ...HOME_VIBE_IDS.filter((id) => id !== first).flatMap((second) => [
    [first, second],
    ...HOME_VIBE_IDS.filter((id) => id !== first && id !== second).map((third) => [
      first,
      second,
      third,
    ]),
  ]),
]);
const DAYS = [undefined, 2, 7];

describe('every search on the real catalogue', () => {
  it.each(['all', ...DESTINATION_AREAS] as const)('finds places for %s', (area) => {
    const empty: string[] = [];
    for (const durationDays of DAYS) {
      for (const selectedVibes of PICKS) {
        const results = rankCities(mockDataset.cities, {
          selectedVibes,
          preferences: { ...(durationDays !== undefined && { durationDays }) },
          filters: { ...(area !== 'all' && { areas: [area] }) },
        });
        if (results.length === 0) {
          empty.push(`${selectedVibes.join('+')}, ${durationDays} days`);
        }
      }
    }
    expect(empty).toEqual([]);
  });
});
