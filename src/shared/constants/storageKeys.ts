/** AsyncStorage keys. Bump the suffix when a persisted shape changes incompatibly. */
export const STORAGE_KEYS = {
  settings: 'somewhere.settings.v1',
  selection: 'somewhere.selection.v1',
  favorites: 'somewhere.favorites.v1',
  journey: 'somewhere.journey.v2',
} as const;
