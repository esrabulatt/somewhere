import { DESTINATION_AREAS } from '@/data/schemas';
import { estimateTripCost, tripDays } from '@/features/recommendations';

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

/** A per-person ceiling; `undefined` means no limit. */
export type BudgetLimit = number | undefined;

export type RegionSummary = {
  area: DestinationArea;
  cityCount: number;
  routeCount: number;
  /** The cheapest trip in the region for one person, or null without prices. */
  fromAmount: number | null;
};

/** One person's trip for the city's shortest recommended stay, as everywhere else. */
export function cityTripCost(city: City): number | null {
  return estimateTripCost(city, tripDays(city, {}));
}

export function fitsBudget(city: City, budget: BudgetLimit): boolean {
  if (budget === undefined) {
    return true;
  }
  const cost = cityTripCost(city);
  return cost !== null && cost <= budget;
}

/** What the globe says about a region. */
export function summariseRegion(cities: readonly City[], region: DestinationArea): RegionSummary {
  const inRegion = citiesForRegion(cities, region, undefined);
  const costs = inRegion.map(cityTripCost).filter((cost) => cost !== null);
  return {
    area: region,
    cityCount: inRegion.length,
    routeCount: inRegion.reduce((sum, city) => sum + city.routeIds.length, 0),
    fromAmount: costs.length === 0 ? null : Math.min(...costs),
  };
}

/** The region's cities within the budget, cheapest first. */
export function citiesForRegion(
  cities: readonly City[],
  region: RegionChoice,
  budget: BudgetLimit,
): City[] {
  const areas = region === 'all' ? DESTINATION_AREAS : regionAreas(region);
  return cities
    .filter((city) => areas.includes(city.destinationArea) && fitsBudget(city, budget))
    .sort((a, b) => (cityTripCost(a) ?? Infinity) - (cityTripCost(b) ?? Infinity));
}

export type RegionSearch = {
  cities: City[];
  /** Why these are not simply the region's cities within the budget, if they are not. */
  instead: 'over-budget' | 'elsewhere' | null;
};

/**
 * What to show for a region, cheapest first and never empty while there are cities: those
 * within the budget, else the region's others, else (no city there yet) cities elsewhere.
 */
export function searchRegion(
  cities: readonly City[],
  region: RegionChoice,
  budget: BudgetLimit,
): RegionSearch {
  const fitting = citiesForRegion(cities, region, budget);
  if (fitting.length > 0) {
    return { cities: fitting, instead: null };
  }
  const inRegion = citiesForRegion(cities, region, undefined);
  if (inRegion.length > 0) {
    return { cities: inRegion, instead: 'over-budget' };
  }
  const byCost = [...cities].sort(
    (a, b) => (cityTripCost(a) ?? Infinity) - (cityTripCost(b) ?? Infinity),
  );
  const affordable = byCost.filter((city) => fitsBudget(city, budget));
  return { cities: affordable.length > 0 ? affordable : byCost, instead: 'elsewhere' };
}

/** Reads a `?budget=` link parameter: a whole positive number, or no limit. */
export function parseBudgetParam(value: string): number | undefined {
  const amount = Number(value);
  return value !== '' && Number.isInteger(amount) && amount > 0 ? amount : undefined;
}
