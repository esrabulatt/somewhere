import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

import { STORAGE_KEYS } from '@/shared/constants';

import { parseSavedSession } from './session';

import type { SessionVault } from './session';

const KEY = STORAGE_KEYS.session;

/**
 * Keeps the session in the phone's encrypted storage. The iOS keychain outlives the app, so a
 * plain marker next to it tells a reinstalled app not to sign anyone in.
 */
export const sessionVault: SessionVault = {
  async read() {
    if ((await AsyncStorage.getItem(KEY)) === null) {
      await SecureStore.deleteItemAsync(KEY);
      return null;
    }
    return parseSavedSession(await SecureStore.getItemAsync(KEY));
  },
  async write(session) {
    await SecureStore.setItemAsync(KEY, JSON.stringify(session));
    await AsyncStorage.setItem(KEY, 'saved');
  },
  async clear() {
    await AsyncStorage.removeItem(KEY);
    await SecureStore.deleteItemAsync(KEY);
  },
};
