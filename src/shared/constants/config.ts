/** Simulated network delay of the mock repository, so loading states show up in development. */
export const MOCK_LATENCY_MS = { min: 300, max: 700 } as const;

/** Off under Jest, so tests never wait on timers. */
export const IS_MOCK_LATENCY_ENABLED = process.env.NODE_ENV !== 'test';

/**
 * Membership works in trial mode only until there is a server, so released builds hide it:
 * no one should meet a sign-up that does not really sign them up.
 */
export const IS_ACCOUNTS_ENABLED = __DEV__;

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
