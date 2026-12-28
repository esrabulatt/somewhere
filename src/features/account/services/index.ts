import { IS_MOCK_LATENCY_ENABLED, MOCK_LATENCY_MS } from '@/shared/constants';

import { TrialAuthClient } from './TrialAuthClient';

import type { AuthClient } from './AuthClient';

export { AuthError } from './AuthClient';

/**
 * The app-wide membership client. When the server is ready, replace this line with a client
 * that calls it, then turn `IS_ACCOUNTS_ENABLED` on for released builds.
 */
export const authClient: AuthClient = new TrialAuthClient({
  latencyMs: IS_MOCK_LATENCY_ENABLED ? MOCK_LATENCY_MS.max : 0,
});
