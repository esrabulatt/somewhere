import { logger } from '@/shared/utils';

import { apiRequest } from './apiRequest';
import { AuthError } from './AuthClient';
import { sessionSchema } from './session';

import type { ApiTarget } from './apiRequest';
import type { AuthClient, PasswordResetInput, SignInInput, SignUpInput } from './AuthClient';
import type { SessionVault } from './session';
import type { Account } from '@/store';

/** An access token this close to its end is renewed first, so it cannot expire on the way. */
const EXPIRY_MARGIN_MS = 30_000;

export type HttpAuthClientOptions = ApiTarget & {
  vault: SessionVault;
  /** Told who is signed in whenever that changes. */
  onAccount: (account: Account | null) => void;
};

function isExpired(error: unknown): boolean {
  return error instanceof AuthError && error.code === 'session-expired';
}

/**
 * Talks to the membership server described in docs/API_SOZLESMESI_UYELIK.md. The short-lived
 * access token stays in memory; the vault keeps what is needed to come back later.
 */
export class HttpAuthClient implements AuthClient {
  private readonly target: ApiTarget;
  private readonly vault: SessionVault;
  private readonly onAccount: (account: Account | null) => void;
  private access: { token: string; expiresAt: number } | null = null;
  private refreshToken: string | null = null;
  private refreshing: Promise<string> | null = null;
  /** Changes with every session, so a late answer cannot bring back one that has ended. */
  private sessionNumber = 0;

  constructor({ baseUrl, platform, vault, onAccount }: HttpAuthClientOptions) {
    this.target = { baseUrl, platform };
    this.vault = vault;
    this.onAccount = onAccount;
  }

  async restore(): Promise<void> {
    const saved = await this.vault.read();
    if (saved === null) {
      return;
    }
    this.refreshToken = saved.refreshToken;
    this.onAccount(saved.account);
    const { sessionNumber } = this;
    try {
      await this.refresh();
    } catch (error) {
      // Without a connection the member stays signed in; only the server can end a session.
      if (isExpired(error) && sessionNumber === this.sessionNumber) {
        await this.closeSession();
      } else {
        logger.warn('Session refresh failed', error);
      }
    }
  }

  async signUp({ name, email, password, language }: SignUpInput): Promise<void> {
    const body = { name: name.trim(), email: email.trim(), password, language };
    await this.openSession(await this.post('/auth/sign-up', body));
  }

  async signIn({ email, password }: SignInInput): Promise<void> {
    await this.openSession(await this.post('/auth/sign-in', { email: email.trim(), password }));
  }

  async signOut(): Promise<void> {
    const body = this.refreshBody();
    await this.closeSession();
    try {
      await this.post('/auth/sign-out', body);
    } catch (error) {
      logger.warn('The server did not hear about signing out', error);
    }
  }

  async requestPasswordReset({ email, language }: PasswordResetInput): Promise<void> {
    await this.post('/auth/password-reset', { email: email.trim(), language });
  }

  async deleteAccount(): Promise<void> {
    const remove = (accessToken: string) =>
      apiRequest(this.target, { method: 'DELETE', path: '/me', accessToken });
    try {
      await remove(await this.accessToken());
    } catch (error) {
      if (!isExpired(error)) {
        throw error;
      }
      await remove(await this.refresh());
    }
    await this.closeSession();
  }

  private post(path: string, body: Record<string, unknown>): Promise<unknown> {
    return apiRequest(this.target, { method: 'POST', path, body });
  }

  private refreshBody(): Record<string, unknown> {
    return this.refreshToken === null ? {} : { refreshToken: this.refreshToken };
  }

  private accessToken(): Promise<string> {
    const { access } = this;
    return access !== null && access.expiresAt - EXPIRY_MARGIN_MS > Date.now()
      ? Promise.resolve(access.token)
      : this.refresh();
  }

  /** A refresh token works once, so requests that need a new session share one refresh. */
  private refresh(): Promise<string> {
    this.refreshing ??= this.requestRefresh().finally(() => {
      this.refreshing = null;
    });
    return this.refreshing;
  }

  private async requestRefresh(): Promise<string> {
    const { sessionNumber } = this;
    const answer = await this.post('/auth/refresh', this.refreshBody());
    if (sessionNumber !== this.sessionNumber) {
      throw new AuthError('session-expired');
    }
    return this.openSession(answer);
  }

  private async openSession(answer: unknown): Promise<string> {
    const session = sessionSchema.parse(answer);
    const { account, accessToken, refreshToken = null, expiresInSeconds } = session;
    this.sessionNumber += 1;
    this.access = { token: accessToken, expiresAt: Date.now() + expiresInSeconds * 1000 };
    this.refreshToken = refreshToken;
    try {
      await this.vault.write({ account, refreshToken });
    } catch (error) {
      logger.warn('The session could not be saved and ends with this visit', error);
    }
    this.onAccount(account);
    return accessToken;
  }

  private async closeSession(): Promise<void> {
    this.sessionNumber += 1;
    this.access = null;
    this.refreshToken = null;
    this.onAccount(null);
    try {
      await this.vault.clear();
    } catch (error) {
      logger.warn('The saved session could not be cleared', error);
    }
  }
}
