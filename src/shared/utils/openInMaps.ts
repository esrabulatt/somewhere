import { Linking, Platform } from 'react-native';

import { logger } from './logger';

import type { LatLng } from '@/shared/types';

function webMapUrl({ latitude, longitude }: LatLng): string {
  return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
}

/** The device's own maps app for a place: Apple Maps on iOS, the `geo:` handler on Android. */
export function mapUrl(coordinates: LatLng, label: string): string {
  const { latitude, longitude } = coordinates;
  const name = encodeURIComponent(label);
  return Platform.select({
    ios: `https://maps.apple.com/?ll=${latitude},${longitude}&q=${name}`,
    android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${name})`,
    default: webMapUrl(coordinates),
  });
}

/** Opens the place in the maps app, falling back to the web map if that fails. */
export async function openInMaps(coordinates: LatLng, label: string): Promise<void> {
  try {
    await Linking.openURL(mapUrl(coordinates, label));
  } catch (error) {
    logger.warn('Could not open the maps app; using the web map', error);
    await Linking.openURL(webMapUrl(coordinates)).catch(() => undefined);
  }
}

function webSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** A search in the device's own maps app, for a place whose position is not known. */
export function mapSearchUrl(query: string): string {
  const text = encodeURIComponent(query);
  return Platform.select({
    ios: `https://maps.apple.com/?q=${text}`,
    android: `geo:0,0?q=${text}`,
    default: webSearchUrl(query),
  });
}

/** Searches for a place in the maps app, falling back to the web map if that fails. */
export async function searchInMaps(query: string): Promise<void> {
  try {
    await Linking.openURL(mapSearchUrl(query));
  } catch (error) {
    logger.warn('Could not open the maps app; using the web map', error);
    await Linking.openURL(webSearchUrl(query)).catch(() => undefined);
  }
}
