/** AsyncStorage keys. Bump the suffix when a persisted shape changes incompatibly. */
export const STORAGE_KEYS = {
  settings: 'somewhere.settings.v1',
  favorites: 'somewhere.favorites.v1',
  journey: 'somewhere.journey.v2',
  /** Start of the keys that keep the backend's last answers. */
  catalogue: 'somewhere.catalogue.v1',
} as const;
