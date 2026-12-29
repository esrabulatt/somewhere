/* eslint-disable import/no-duplicates -- the resolver takes both platform files for one */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

import { sessionVault } from '../services/sessionVault';
import { sessionVault as webVault } from '../services/sessionVault.web';

const mockKeychain = new Map<string, string>();
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn((key: string) => Promise.resolve(mockKeychain.get(key) ?? null)),
  setItemAsync: jest.fn((key: string, value: string) => {
    mockKeychain.set(key, value);
    return Promise.resolve();
  }),
  deleteItemAsync: jest.fn((key: string) => {
    mockKeychain.delete(key);
    return Promise.resolve();
  }),
}));

const SESSION = {
  account: { id: 'usr_1', name: 'Deniz', email: 'deniz@example.com' },
  refreshToken: 'refresh-1',
};

beforeEach(async () => {
  mockKeychain.clear();
  await AsyncStorage.clear();
});

async function plainStorage(): Promise<string> {
  const keys = await AsyncStorage.getAllKeys();
  return JSON.stringify(await AsyncStorage.multiGet(keys));
}

describe('on a phone', () => {
  it('keeps the session in encrypted storage only', async () => {
    await sessionVault.write(SESSION);
    await expect(sessionVault.read()).resolves.toEqual(SESSION);
    expect(await plainStorage()).not.toMatch(/refresh-1|deniz@example/);
    await sessionVault.clear();
    await expect(sessionVault.read()).resolves.toBeNull();
    expect(mockKeychain.size).toBe(0);
  });

  it('does not sign anyone in after the app was removed and installed again', async () => {
    await sessionVault.write(SESSION);
    await AsyncStorage.clear();
    await expect(sessionVault.read()).resolves.toBeNull();
    expect(mockKeychain.size).toBe(0);
  });

  it('ignores a session it cannot read', async () => {
    await sessionVault.write(SESSION);
    const [key = ''] = mockKeychain.keys();
    await SecureStore.setItemAsync(key, 'not json');
    await expect(sessionVault.read()).resolves.toBeNull();
  });
});

describe('in a browser', () => {
  it('never keeps the refresh token', async () => {
    await webVault.write(SESSION);
    expect(await plainStorage()).not.toContain('refresh-1');
    await expect(webVault.read()).resolves.toEqual({ ...SESSION, refreshToken: null });
    await webVault.clear();
    await expect(webVault.read()).resolves.toBeNull();
  });
});
