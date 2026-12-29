import { parseApiUrl } from './parseApiUrl';

/** Simulated network delay of the mock repository, so loading states show up in development. */
export const MOCK_LATENCY_MS = { min: 300, max: 700 } as const;

/** Off in released builds, and under Jest, so tests never wait on timers. */
export const IS_MOCK_LATENCY_ENABLED = __DEV__ && process.env.NODE_ENV !== 'test';

/** The server's address, from `.env` (see `.env.example`) or the build's environment. */
export const API_URL = parseApiUrl(process.env.EXPO_PUBLIC_API_URL, __DEV__);

/**
 * A released build without a server address hides membership: no one should meet a sign-up
 * that cannot work. In development it is always there, and says it could not connect.
 */
export const IS_ACCOUNTS_ENABLED = __DEV__ || API_URL !== undefined;

/** How many vibes a user may pick; the order of picking is their priority. */
export const MAX_SELECTED_VIBES = 3;

/**
 * The experiences the home screen offers, in display order. The catalogue may hold more:
 * those still describe cities, but cannot be picked.
 */
export const HOME_VIBE_IDS: readonly string[] = [
  'sea',
  'nightlife',
  'culture',
  'nature',
  'food',
  'adventure',
  'romantic',
  'city-discovery',
];
