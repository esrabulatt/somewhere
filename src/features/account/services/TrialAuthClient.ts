import { AuthError } from './AuthClient';

import type { AuthClient, SignInInput, SignUpInput } from './AuthClient';
import type { Account } from '@/store';

type Member = { account: Account; password: string };

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Stands in for the membership server while there is none. Members live in memory only:
 * nothing is sent or saved, and closing the app forgets them.
 */
export class TrialAuthClient implements AuthClient {
  private readonly members = new Map<string, Member>();
  private readonly latencyMs: number;
  private nextId = 1;

  constructor({ latencyMs = 0 }: { latencyMs?: number } = {}) {
    this.latencyMs = latencyMs;
  }

  async signUp({ name, email, password }: SignUpInput): Promise<Account> {
    await this.simulateLatency();
    const key = normalizeEmail(email);
    if (this.members.has(key)) {
      throw new AuthError('email-taken');
    }
    const account = { id: `trial-${this.nextId}`, name: name.trim(), email: key };
    this.nextId += 1;
    this.members.set(key, { account, password });
    return account;
  }

  async signIn({ email, password }: SignInInput): Promise<Account> {
    await this.simulateLatency();
    const member = this.members.get(normalizeEmail(email));
    if (member === undefined || member.password !== password) {
      throw new AuthError('invalid-credentials');
    }
    return member.account;
  }

  signOut(): Promise<void> {
    return this.simulateLatency();
  }

  requestPasswordReset(): Promise<void> {
    return this.simulateLatency();
  }

  async deleteAccount(accountId: string): Promise<void> {
    await this.simulateLatency();
    for (const [email, { account }] of this.members) {
      if (account.id === accountId) {
        this.members.delete(email);
      }
    }
  }

  private simulateLatency(): Promise<void> {
    return this.latencyMs === 0
      ? Promise.resolve()
      : new Promise((resolve) => setTimeout(resolve, this.latencyMs));
  }
}
