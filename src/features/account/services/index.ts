import { Platform } from 'react-native';

import { API_URL } from '@/shared/constants';
import { useAccountStore } from '@/store';

import { HttpAuthClient } from './HttpAuthClient';
import { sessionVault } from './sessionVault';

import type { AuthClient } from './AuthClient';

export { AuthError } from './AuthClient';

/** The app-wide membership client. */
export const authClient: AuthClient = new HttpAuthClient({
  baseUrl: API_URL,
  platform: Platform.OS === 'web' ? 'web' : 'app',
  vault: sessionVault,
  onAccount: (account) => useAccountStore.getState().setAccount(account),
});
