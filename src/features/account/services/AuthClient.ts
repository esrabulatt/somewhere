import type { Language } from '@/shared/constants';

/** `language` decides the language of the emails the server sends. */
export type SignUpInput = { name: string; email: string; password: string; language: Language };
export type SignInInput = { email: string; password: string };
export type PasswordResetInput = { email: string; language: Language };

/** What the server may refuse, in the words of docs/API_SOZLESMESI_UYELIK.md. */
export const AUTH_ERROR_CODES = [
  'email-taken',
  'invalid-credentials',
  'invalid-input',
  'session-expired',
  'too-many-requests',
] as const;
export type AuthErrorCode = (typeof AUTH_ERROR_CODES)[number];

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode) {
    super(code);
    this.name = 'AuthError';
    this.code = code;
  }
}

/** Everything the app asks of the membership server. The client also keeps the session. */
export interface AuthClient {
  /** Brings back the member who was signed in when the app was last open, if any. */
  restore(): Promise<void>;
  signUp(input: SignUpInput): Promise<void>;
  signIn(input: SignInInput): Promise<void>;
  /** Signs out on this device even when the server cannot be reached. */
  signOut(): Promise<void>;
  /** Answers the same way whether or not the address has an account. */
  requestPasswordReset(input: PasswordResetInput): Promise<void>;
  deleteAccount(): Promise<void>;
}
