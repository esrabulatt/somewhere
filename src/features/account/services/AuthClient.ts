import type { Account } from '@/store';

export type SignUpInput = { name: string; email: string; password: string };
export type SignInInput = { email: string; password: string };

/** What the server may refuse, in the words of docs/API_SOZLESMESI_UYELIK.md. */
export type AuthErrorCode = 'email-taken' | 'invalid-credentials';

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode) {
    super(code);
    this.name = 'AuthError';
    this.code = code;
  }
}

/** Everything the app asks of the membership server. */
export interface AuthClient {
  signUp(input: SignUpInput): Promise<Account>;
  signIn(input: SignInInput): Promise<Account>;
  signOut(): Promise<void>;
  /** Answers the same way whether or not the address has an account. */
  requestPasswordReset(email: string): Promise<void>;
  deleteAccount(accountId: string): Promise<void>;
}
