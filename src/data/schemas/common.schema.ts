import { z } from 'zod';

import { isValidBlurhash } from '@/shared/utils';

const KEBAB_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Dot-separated content key; segments follow the id alphabet so ids can be embedded. */
const CONTENT_KEY = /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/;

export const idSchema = z.string().regex(KEBAB_ID, { message: 'Ids must be lowercase kebab-case' });

/** Key into the `content` i18n namespace. The text lives in the locale files, not the data. */
export const contentKeySchema = z.string().regex(CONTENT_KEY, { message: 'Invalid content key' });

export const coordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export const httpsUrlSchema = z.url({ protocol: /^https$/ });

export const blurhashSchema = z.string().refine(isValidBlurhash, { message: 'Invalid blurhash' });

export const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;
export const seasonSchema = z.enum(SEASONS);

export const TRAVELER_TYPES = ['solo', 'couple', 'friends', 'family'] as const;
export const travelerTypeSchema = z.enum(TRAVELER_TYPES);

export const TRAVEL_STYLES = ['relaxed', 'balanced', 'active'] as const;
export const travelStyleSchema = z.enum(TRAVEL_STYLES);

/**
 * Destination groups the user can limit a search to; every city is in exactly one. `domestic`
 * means Türkiye, `europe` is Europe without the Balkans and `asia` is Asia without the
 * Middle East. The home screen offers whole continents (see `regionAreas` in the globe).
 */
export const DESTINATION_AREAS = [
  'domestic',
  'balkans',
  'europe',
  'middle-east',
  'asia',
  'africa',
  'north-america',
  'south-america',
  'oceania',
] as const;
export const destinationAreaSchema = z.enum(DESTINATION_AREAS);

export const TRANSPORT_MODES = ['flight', 'car', 'train', 'bus'] as const;
export const transportModeSchema = z.enum(TRANSPORT_MODES);

/**
 * How a place is reached when a car does not get there: only on foot (a pedestrian quarter, a
 * trail), or by boat, train or cable car. Missing means an ordinary road leads to it.
 */
export const PLACE_ACCESS = ['foot', 'boat', 'rail', 'cable-car'] as const;
export const placeAccessSchema = z.enum(PLACE_ACCESS);

/** An array whose items must not repeat. */
export function uniqueArray<T extends z.ZodType>(item: T): z.ZodArray<T> {
  return z.array(item).refine((values) => new Set(values).size === values.length, {
    message: 'Values must be unique',
  });
}

/** An array of objects whose `id`s must not repeat (they are used as list keys). */
export function uniqueById<T extends z.ZodType<{ id: string }>>(item: T) {
  return z
    .array(item)
    .refine((values) => new Set(values.map((value) => value.id)).size === values.length, {
      message: 'Ids must be unique',
    });
}

export type Coordinates = z.infer<typeof coordinatesSchema>;
export type Season = z.infer<typeof seasonSchema>;
export type TravelerType = z.infer<typeof travelerTypeSchema>;
export type TravelStyle = z.infer<typeof travelStyleSchema>;
export type TransportMode = z.infer<typeof transportModeSchema>;
export type PlaceAccess = z.infer<typeof placeAccessSchema>;
export type DestinationArea = z.infer<typeof destinationAreaSchema>;
