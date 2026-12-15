import { makeCity } from '@/test/cityFactory';

import { packingItems, packingSeason, seasonOfDate } from '../index';

describe('packing list', () => {
  it('knows the season of a date', () => {
    expect(seasonOfDate(new Date(2026, 0, 10))).toBe('winter');
    expect(seasonOfDate(new Date(2026, 6, 10))).toBe('summer');
    expect(seasonOfDate(new Date(2026, 9, 10))).toBe('autumn');
  });

  it('packs for the asked season, else now if the city suits it, else its best season', () => {
    const city = makeCity({ id: 'kapadokya', bestSeasons: ['spring', 'autumn'] });
    expect(packingSeason(city, 'winter', new Date(2026, 9, 1))).toBe('winter');
    expect(packingSeason(city, undefined, new Date(2026, 9, 1))).toBe('autumn');
    expect(packingSeason(city, undefined, new Date(2026, 6, 1))).toBe('spring');
  });

  it('fits the list to the season, the destination and its vibes', () => {
    const kas = makeCity({ id: 'kas', vibeScores: { sea: 92, nature: 80 } });
    expect(packingItems(kas, 'summer')).toEqual([
      'id-card',
      'charger',
      'walking-shoes',
      'sunscreen',
      'sun-hat',
      'swimwear',
      'daypack',
      'medicine',
    ]);
    const kotor = makeCity({ id: 'kotor', destinationArea: 'balkans', vibeScores: { sea: 80 } });
    const winter = packingItems(kotor, 'winter');
    expect(winter).toEqual(expect.arrayContaining(['passport', 'currency', 'warm-coat']));
    expect(winter).not.toContain('swimwear');
  });
});
