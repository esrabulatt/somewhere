import type { City, Season } from '@/data';

/** Packing items; their labels live under `planner.packing.items`. */
export const PACKING_ITEMS = [
  'id-card',
  'passport',
  'currency',
  'charger',
  'walking-shoes',
  'medicine',
  'sunscreen',
  'sun-hat',
  'swimwear',
  'light-jacket',
  'umbrella',
  'warm-coat',
  'beanie-gloves',
  'daypack',
] as const;
export type PackingItemId = (typeof PACKING_ITEMS)[number];

/** A vibe this strong makes its gear worth packing. */
const STRONG_VIBE = 70;

const SEASON_BY_MONTH: readonly Season[] = [
  'winter',
  'winter',
  'spring',
  'spring',
  'spring',
  'summer',
  'summer',
  'summer',
  'autumn',
  'autumn',
  'autumn',
  'winter',
];

const SEASON_ITEMS: Record<Season, readonly PackingItemId[]> = {
  summer: ['sunscreen', 'sun-hat'],
  spring: ['light-jacket', 'umbrella'],
  autumn: ['light-jacket', 'umbrella'],
  winter: ['warm-coat', 'beanie-gloves'],
};

export function seasonOfDate(date: Date): Season {
  return SEASON_BY_MONTH[date.getMonth()] ?? 'summer';
}

/**
 * The season to pack for: the one the user asked for, otherwise the current one if the city
 * suits it, otherwise the city's best season.
 */
export function packingSeason(city: City, preferred: Season | undefined, today: Date): Season {
  if (preferred !== undefined) {
    return preferred;
  }
  const current = seasonOfDate(today);
  if (city.bestSeasons.length === 0 || city.bestSeasons.includes(current)) {
    return current;
  }
  return city.bestSeasons[0] ?? current;
}

/** A short packing list for this city and season. */
export function packingItems(city: City, season: Season): PackingItemId[] {
  const isAbroad = city.destinationArea !== 'domestic';
  const score = (vibe: string) => city.vibeScores[vibe] ?? 0;
  return [
    ...(isAbroad ? (['passport', 'currency'] as const) : (['id-card'] as const)),
    'charger',
    'walking-shoes',
    ...SEASON_ITEMS[season],
    ...(season !== 'winter' && score('sea') >= STRONG_VIBE ? (['swimwear'] as const) : []),
    ...(score('nature') >= STRONG_VIBE ? (['daypack'] as const) : []),
    'medicine',
  ];
}
