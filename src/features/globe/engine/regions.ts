import { DESTINATION_AREAS } from '@/data/schemas';

import type { City, DestinationArea } from '@/data';

/**
 * The first level of the region choice: Türkiye for quick access, then the continents. A
 * continent stands for all of its areas; the ones the data tells apart are its subregions.
 */
export const CONTINENTS = [
  'domestic',
  'europe',
  'asia',
  'africa',
  'north-america',
  'south-america',
  'oceania',
] as const satisfies readonly DestinationArea[];

/** What can be chosen: a region, or anywhere. */
export type RegionChoice = DestinationArea | 'all';

const SUBREGIONS: Partial<Record<DestinationArea, readonly DestinationArea[]>> = {
  europe: ['balkans'],
  asia: ['middle-east'],
};

export function subregionsOf(region: DestinationArea): readonly DestinationArea[] {
  return SUBREGIONS[region] ?? [];
}

/** The destination areas a region covers: "Europe" includes the Balkans. */
export function regionAreas(region: DestinationArea): DestinationArea[] {
  return [region, ...subregionsOf(region)];
}

/** The first-level region a region belongs to (itself, unless it is a subregion). */
export function continentOf(region: DestinationArea): DestinationArea {
  return CONTINENTS.find((continent) => regionAreas(continent).includes(region)) ?? region;
}

/** Where each region's pin sits on the globe, in degrees. */
export type GlobeRegion = { area: DestinationArea; latitude: number; longitude: number };

export const GLOBE_REGIONS: readonly GlobeRegion[] = [
  { area: 'domestic', latitude: 39, longitude: 35 },
  { area: 'balkans', latitude: 43.5, longitude: 19.5 },
  { area: 'europe', latitude: 47, longitude: 4 },
  { area: 'middle-east', latitude: 29.5, longitude: 43 },
  { area: 'asia', latitude: 44, longitude: 68 },
  { area: 'africa', latitude: 6, longitude: 21 },
  { area: 'north-america', latitude: 40, longitude: -98 },
  { area: 'south-america', latitude: -13, longitude: -58 },
  { area: 'oceania', latitude: -25, longitude: 134 },
];

/**
 * Which region a saved area filter stands for: `all` without a limit, or null for a mix no
 * region covers (put together in the next step).
 */
export function regionForAreas(areas: readonly DestinationArea[] | undefined): RegionChoice | null {
  if (areas === undefined || areas.length === 0 || areas.length === DESTINATION_AREAS.length) {
    return 'all';
  }
  const match = GLOBE_REGIONS.find(({ area }) => {
    const covered = regionAreas(area);
    return covered.length === areas.length && covered.every((item) => areas.includes(item));
  });
  return match?.area ?? null;
}

export type RegionSummary = {
  area: DestinationArea;
  cityCount: number;
  routeCount: number;
};

/** The region's cities (every city for `all`) by name. */
export function citiesForRegion(cities: readonly City[], region: RegionChoice): City[] {
  const areas = region === 'all' ? DESTINATION_AREAS : regionAreas(region);
  return byName(cities.filter((city) => areas.includes(city.destinationArea)));
}

function byName(cities: readonly City[]): City[] {
  return [...cities].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
}

/** What the globe says about a region. */
export function summariseRegion(cities: readonly City[], region: DestinationArea): RegionSummary {
  const inRegion = citiesForRegion(cities, region);
  return {
    area: region,
    cityCount: inRegion.length,
    routeCount: inRegion.reduce((sum, city) => sum + city.routeIds.length, 0),
  };
}

export type RegionSearch = {
  cities: City[];
  /** The region has no city yet, so these are cities elsewhere. */
  isElsewhere: boolean;
};

/** What to show for a region; never empty while there are cities anywhere. */
export function searchRegion(cities: readonly City[], region: RegionChoice): RegionSearch {
  const inRegion = citiesForRegion(cities, region);
  return inRegion.length > 0
    ? { cities: inRegion, isElsewhere: false }
    : { cities: byName(cities), isElsewhere: true };
}
