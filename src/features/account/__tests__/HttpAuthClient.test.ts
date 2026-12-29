import { createFakeAuthServer } from '@/test';

import { HttpAuthClient } from '../services/HttpAuthClient';

import type { HttpAuthClientOptions } from '../services/HttpAuthClient';
import type { SavedSession } from '../services/session';
import type { Account } from '@/store';

const PASSWORD = ' gizli-123 ';
const MEMBER = {
  name: ' Deniz Gezgin ',
  email: ' deniz@example.com ',
  password: PASSWORD,
  language: 'tr',
} as const;

const realFetch = globalThis.fetch;
let server = createFakeAuthServer();

beforeEach(() => {
  server = createFakeAuthServer();
  Object.assign(globalThis, { fetch: server.fetch });
  jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
  Object.assign(globalThis, { fetch: realFetch });
  jest.restoreAllMocks();
  jest.useRealTimers();
});

/** One phone: clients made from the same device share its vault, like opening the app again. */
function createDevice(saved: SavedSession | null = null) {
  const device: { saved: SavedSession | null; account?: Account | null } = { saved };
  const vault = {
    read: jest.fn(() => Promise.resolve(device.saved)),
    write: jest.fn((session: SavedSession) => {
      device.saved = session;
      return Promise.resolve();
    }),
    clear: jest.fn(() => {
      device.saved = null;
      return Promise.resolve();
    }),
  };
  const open = (options: Partial<HttpAuthClientOptions> = {}) =>
    new HttpAuthClient({
      baseUrl: 'https://api.example.com',
      platform: 'app',
      vault,
      onAccount: (account) => {
        device.account = account;
      },
      ...options,
    });
  return { device, vault, open };
}

const paths = () => server.requests.map(({ path }) => path);

describe('signing up and in', () => {
  it('sends trimmed fields, but the password as typed, and keeps the session', async () => {
    const { device, open } = createDevice();
    await open().signUp(MEMBER);
    expect(server.requests[0]).toMatchObject({
      path: '/auth/sign-up',
      credentials: 'omit',
      body: {
        name: 'Deniz Gezgin',
        email: 'deniz@example.com',
        password: PASSWORD,
        language: 'tr',
      },
    });
    expect(server.requests[0]?.headers.get('X-Client')).toBe('app');
    expect(device.account).toMatchObject({ name: 'Deniz Gezgin' });
    expect(device.saved).toMatchObject({ refreshToken: 'refresh-1' });
  });

  it('passes on what the server refuses', async () => {
    const { device, open } = createDevice();
    const client = open();
    await client.signUp(MEMBER);
    await expect(client.signUp(MEMBER)).rejects.toMatchObject({ code: 'email-taken' });
    await expect(
      open().signIn({ email: MEMBER.email, password: PASSWORD.trim() }),
    ).rejects.toMatchObject({ code: 'invalid-credentials' });
    expect(device.account).toMatchObject({ name: 'Deniz Gezgin' });
  });

  it('fails plainly on an unknown error, a malformed answer or no server address', async () => {
    const { device, open } = createDevice();
    const input = { email: MEMBER.email, password: PASSWORD };
    server.fetch.mockResolvedValueOnce(new Response('<html>', { status: 502 }));
    await expect(open().signIn(input)).rejects.toThrow('502');
    server.fetch.mockResolvedValueOnce(new Response('{"account":{}}', { status: 200 }));
    await expect(open().signIn(input)).rejects.toThrow();
    server.fetch.mockClear();
    await expect(open({ baseUrl: undefined }).signIn(input)).rejects.toThrow('EXPO_PUBLIC_API_URL');
    expect(server.fetch).not.toHaveBeenCalled();
    expect(device.account).toBeUndefined();
  });

  it('gives up on a server that does not answer', async () => {
    jest.useFakeTimers();
    server.fetch.mockImplementationOnce(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
        }),
    );
    const { open } = createDevice();
    const attempt = expect(open().signIn(MEMBER)).rejects.toThrow('aborted');
    await jest.advanceTimersByTimeAsync(15_000);
    await attempt;
  });

  it('signs in even when the session cannot be saved', async () => {
    const { device, vault, open } = createDevice();
    vault.write.mockRejectedValueOnce(new Error('locked'));
    await open().signUp(MEMBER);
    expect(device.account).toMatchObject({ email: 'deniz@example.com' });
  });

  it('uses the cookie in browsers', async () => {
    const { open } = createDevice({
      account: { id: 'usr_1', name: 'Deniz', email: 'deniz@example.com' },
      refreshToken: null,
    });
    await open({ platform: 'web' }).restore();
    expect(server.requests[0]).toMatchObject({
      path: '/auth/refresh',
      credentials: 'include',
      body: {},
    });
    expect(server.requests[0]?.headers.get('X-Client')).toBe('web');
  });
});

describe('coming back', () => {
  it('does nothing for a guest', async () => {
    const { device, open } = createDevice();
    await open().restore();
    expect(server.requests).toEqual([]);
    expect(device.account).toBeUndefined();
  });

  it('signs the member back in and keeps the new refresh token', async () => {
    const { device, open } = createDevice();
    await open().signUp(MEMBER);
    device.account = null;
    await open().restore();
    expect(device.account).toMatchObject({ email: 'deniz@example.com' });
    expect(device.saved?.refreshToken).toBe('refresh-2');
  });

  it('keeps the member signed in without a connection', async () => {
    const { device, open } = createDevice();
    await open().signUp(MEMBER);
    server.setOnline(false);
    await open().restore();
    expect(device.account).toMatchObject({ email: 'deniz@example.com' });
    expect(device.saved?.refreshToken).toBe('refresh-1');
  });

  it('becomes a guest when the server has ended the session', async () => {
    const { device, open } = createDevice();
    await open().signUp(MEMBER);
    server.endRefreshTokens();
    await open().restore();
    expect(device.account).toBeNull();
    expect(device.saved).toBeNull();
  });

  it('does not bring back a session that ended while it was being renewed', async () => {
    const { device, open } = createDevice();
    await open().signUp(MEMBER);
    const client = open();
    const restoring = client.restore();
    await Promise.resolve();
    await Promise.resolve();
    expect(paths()).toContain('/auth/refresh');
    await client.signOut();
    await restoring;
    expect(device.account).toBeNull();
    expect(device.saved).toBeNull();
  });
});

describe('leaving', () => {
  it('signs out on the device and the server', async () => {
    const { device, open } = createDevice();
    const client = open();
    await client.signUp(MEMBER);
    await client.signOut();
    expect(server.requests.at(-1)).toMatchObject({
      path: '/auth/sign-out',
      body: { refreshToken: 'refresh-1' },
    });
    expect(device).toEqual({ account: null, saved: null });
  });

  it('signs out on the device even when nothing else works', async () => {
    const { device, vault, open } = createDevice();
    const client = open();
    await client.signUp(MEMBER);
    server.setOnline(false);
    vault.clear.mockRejectedValueOnce(new Error('locked'));
    await client.signOut();
    expect(device.account).toBeNull();
  });

  it('deletes the account', async () => {
    const { device, open } = createDevice();
    const client = open();
    await client.signUp(MEMBER);
    await client.deleteAccount();
    expect(paths()).toEqual(['/auth/sign-up', '/me']);
    expect(device).toEqual({ account: null, saved: null });
    await expect(client.signIn(MEMBER)).rejects.toMatchObject({ code: 'invalid-credentials' });
  });

  it('renews an access token that is about to end, or that the server refuses', async () => {
    const { open } = createDevice();
    server.setExpiresInSeconds(20);
    const early = open();
    await early.signUp(MEMBER);
    await early.deleteAccount();
    expect(paths()).toEqual(['/auth/sign-up', '/auth/refresh', '/me']);

    server.requests.length = 0;
    server.setExpiresInSeconds(900);
    const refused = open();
    await refused.signUp(MEMBER);
    server.endAccessTokens();
    await refused.deleteAccount();
    expect(paths()).toEqual(['/auth/sign-up', '/me', '/auth/refresh', '/me']);
  });

  it('keeps the member, and says why, when the account could not be deleted', async () => {
    const { device, open } = createDevice();
    const client = open();
    await client.signUp(MEMBER);
    server.setOnline(false);
    await expect(client.deleteAccount()).rejects.toThrow('offline');
    server.setOnline(true);
    server.endAccessTokens();
    server.endRefreshTokens();
    await expect(client.deleteAccount()).rejects.toMatchObject({ code: 'session-expired' });
    expect(device.account).toMatchObject({ email: 'deniz@example.com' });
  });
});

it('asks for a reset email in the language on screen', async () => {
  const { open } = createDevice();
  await open().requestPasswordReset({ email: ' deniz@example.com', language: 'en' });
  expect(server.requests[0]).toMatchObject({
    path: '/auth/password-reset',
    body: { email: 'deniz@example.com', language: 'en' },
  });
});
