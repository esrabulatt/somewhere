import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/shared/constants';

import { parseSavedSession } from './session';

import type { SessionVault } from './session';

const KEY = STORAGE_KEYS.session;

/**
 * Browsers have no safe place for a token that scripts can read, so only who is signed in is
 * kept here. The refresh token stays in the server's HttpOnly cookie.
 */
export const sessionVault: SessionVault = {
  async read() {
    return parseSavedSession(await AsyncStorage.getItem(KEY));
  },
  write: ({ account }) =>
    AsyncStorage.setItem(KEY, JSON.stringify({ account, refreshToken: null })),
  clear: () => AsyncStorage.removeItem(KEY),
};
