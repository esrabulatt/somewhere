import { z } from 'zod';

import { AUTH_ERROR_CODES, AuthError } from './AuthClient';

const TIMEOUT_MS = 15_000;

const errorBodySchema = z.object({ code: z.enum(AUTH_ERROR_CODES) });

export type ApiRequest = {
  method: 'POST' | 'DELETE';
  path: string;
  body?: Record<string, unknown>;
  accessToken?: string;
};

export type ApiTarget = {
  /** Without an address every request fails, as it would without a connection. */
  baseUrl: string | undefined;
  /** Browsers get their refresh token as a cookie, the phone app gets it in the answer. */
  platform: 'web' | 'app';
};

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  return text === '' ? null : JSON.parse(text);
}

async function toError(response: Response): Promise<Error> {
  const body = errorBodySchema.safeParse(await readJson(response).catch(() => null));
  if (body.success) {
    return new AuthError(body.data.code);
  }
  return new Error(`The server answered ${response.status}`);
}

/** Sends one request. Refusals named in the contract become an `AuthError`. */
export async function apiRequest(
  { baseUrl, platform }: ApiTarget,
  { method, path, body, accessToken }: ApiRequest,
): Promise<unknown> {
  if (baseUrl === undefined) {
    throw new Error('EXPO_PUBLIC_API_URL is not set');
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      credentials: platform === 'web' ? 'include' : 'omit',
      headers: {
        Accept: 'application/json',
        'X-Client': platform,
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(accessToken !== undefined && { Authorization: `Bearer ${accessToken}` }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw await toError(response);
    }
    return await readJson(response);
  } finally {
    clearTimeout(timer);
  }
}
