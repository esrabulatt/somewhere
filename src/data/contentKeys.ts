import type { Dataset } from './schemas';

/** Content key holding a country's display name, e.g. `TR` → `countries.tr`. */
export function countryContentKey(countryCode: string): string {
  return `countries.${countryCode.toLowerCase()}`;
}

/** Every content key the catalogue refers to, without duplicates. */
export function collectContentKeys(dataset: Dataset): string[] {
  const keys = [
    ...dataset.vibes.flatMap((vibe) => [vibe.titleKey, vibe.descriptionKey]),
    ...dataset.cities.flatMap((city) => [
      city.summaryKey,
      countryContentKey(city.countryCode),
      ...(city.stays ?? []).flatMap((stay) => [stay.nameKey, stay.conceptKey]),
      ...(city.dishes ?? []).flatMap((dish) => [dish.nameKey, dish.descriptionKey]),
      ...(city.restaurants ?? []).flatMap((place) => [place.areaKey, place.descriptionKey]),
    ]),
    ...dataset.experiences.flatMap((experience) => [
      experience.titleKey,
      experience.descriptionKey,
      ...experience.tipsKeys,
    ]),
    ...dataset.routes.flatMap((route) => [
      route.titleKey,
      ...route.days.flatMap((day) => [
        day.titleKey,
        ...day.stops.flatMap((stop) => stop.noteKey ?? []),
      ]),
    ]),
  ];
  return [...new Set(keys)];
}
