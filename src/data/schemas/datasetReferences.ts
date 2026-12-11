import type { City } from './city.schema';
import type { Experience } from './experience.schema';
import type { DataIssue } from './issues';
import type { Route } from './route.schema';
import type { Vibe } from './vibe.schema';

type DatasetShape = {
  vibes: Vibe[];
  cities: City[];
  routes: Route[];
  experiences: Experience[];
};

type Lookups = {
  vibeIds: Set<string>;
  cities: Map<string, City>;
  routes: Map<string, Route>;
  experiences: Map<string, Experience>;
};

function duplicateIdIssues(collection: string, items: readonly { id: string }[]): DataIssue[] {
  const seen = new Set<string>();
  const issues: DataIssue[] = [];
  items.forEach((item, index) => {
    if (seen.has(item.id)) {
      issues.push({ path: [collection, index, 'id'], message: `Duplicate id "${item.id}"` });
    }
    seen.add(item.id);
  });
  return issues;
}

function cityIssues(city: City, index: number, lookups: Lookups): DataIssue[] {
  const issues: DataIssue[] = [];
  const at = (...path: (string | number)[]) => ['cities', index, ...path];
  for (const vibeId of Object.keys(city.vibeScores)) {
    if (!lookups.vibeIds.has(vibeId)) {
      issues.push({ path: at('vibeScores', vibeId), message: `Unknown vibe "${vibeId}"` });
    }
  }
  city.highlightExperienceIds.forEach((id, i) => {
    if (lookups.experiences.get(id)?.cityId !== city.id) {
      issues.push({
        path: at('highlightExperienceIds', i),
        message: `"${id}" is not in this city`,
      });
    }
  });
  city.routeIds.forEach((id, i) => {
    if (lookups.routes.get(id)?.cityId !== city.id) {
      issues.push({ path: at('routeIds', i), message: `"${id}" is not a route of this city` });
    }
  });
  return issues;
}

function routeIssues(route: Route, index: number, lookups: Lookups): DataIssue[] {
  const issues: DataIssue[] = [];
  const city = lookups.cities.get(route.cityId);
  if (!city) {
    issues.push({ path: ['routes', index, 'cityId'], message: `Unknown city "${route.cityId}"` });
  } else if (!city.routeIds.includes(route.id)) {
    issues.push({ path: ['routes', index, 'id'], message: 'Route is not listed by its city' });
  }
  if (!lookups.vibeIds.has(route.primaryVibe)) {
    issues.push({ path: ['routes', index, 'primaryVibe'], message: 'Unknown vibe' });
  }
  route.days.forEach((day, dayIndex) => {
    day.stops.forEach((stop, stopIndex) => {
      if (stop.experienceId !== undefined) {
        if (lookups.experiences.get(stop.experienceId)?.cityId !== route.cityId) {
          issues.push({
            path: ['routes', index, 'days', dayIndex, 'stops', stopIndex, 'experienceId'],
            message: `"${stop.experienceId}" is not an experience of this city`,
          });
        }
      }
    });
  });
  return issues;
}

function experienceIssues(experience: Experience, index: number, lookups: Lookups): DataIssue[] {
  const issues: DataIssue[] = [];
  if (!lookups.cities.has(experience.cityId)) {
    issues.push({ path: ['experiences', index, 'cityId'], message: 'Unknown city' });
  }
  experience.vibeIds.forEach((vibeId, i) => {
    if (!lookups.vibeIds.has(vibeId)) {
      issues.push({
        path: ['experiences', index, 'vibeIds', i],
        message: `Unknown vibe "${vibeId}"`,
      });
    }
  });
  return issues;
}

/**
 * Checks every id reference between collections: ids are unique, and cities, routes and
 * experiences only point at records that exist and belong to the same city.
 */
export function findReferenceIssues(dataset: DatasetShape): DataIssue[] {
  const lookups: Lookups = {
    vibeIds: new Set(dataset.vibes.map((vibe) => vibe.id)),
    cities: new Map(dataset.cities.map((city) => [city.id, city])),
    routes: new Map(dataset.routes.map((route) => [route.id, route])),
    experiences: new Map(dataset.experiences.map((experience) => [experience.id, experience])),
  };
  return [
    ...duplicateIdIssues('vibes', dataset.vibes),
    ...duplicateIdIssues('cities', dataset.cities),
    ...duplicateIdIssues('routes', dataset.routes),
    ...duplicateIdIssues('experiences', dataset.experiences),
    ...dataset.cities.flatMap((city, i) => cityIssues(city, i, lookups)),
    ...dataset.routes.flatMap((route, i) => routeIssues(route, i, lookups)),
    ...dataset.experiences.flatMap((experience, i) => experienceIssues(experience, i, lookups)),
  ];
}
