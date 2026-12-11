/** Simulated network delay of the mock repository, so loading states show up in development. */
export const MOCK_LATENCY_MS = { min: 300, max: 700 } as const;

/** Off under Jest, so tests never wait on timers. */
export const IS_MOCK_LATENCY_ENABLED = process.env.NODE_ENV !== 'test';

/** How many vibes a user may pick; the order of picking is their priority. */
export const MAX_SELECTED_VIBES = 3;
