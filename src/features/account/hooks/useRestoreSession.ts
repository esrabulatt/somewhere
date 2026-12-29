import { useEffect } from 'react';

import { logger } from '@/shared/utils';

import { authClient } from '../services';

/** Signs the last member back in when the app opens. The app does not wait for it. */
export function useRestoreSession(): void {
  useEffect(() => {
    authClient.restore().catch((error: unknown) => logger.warn('Session restore failed', error));
  }, []);
}
