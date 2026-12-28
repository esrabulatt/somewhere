import { z } from 'zod';

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_NAME_LENGTH = 60;

/** Keys under `account.fieldErrors`. */
export type FieldError =
  'nameRequired' | 'emailInvalid' | 'passwordRequired' | 'passwordTooShort' | 'emailRequired';

/** Returns what is wrong with a typed value, or nothing when it is fine. */
export type FieldRule = (value: string) => FieldError | undefined;

export const checkName: FieldRule = (value) => (value.trim() === '' ? 'nameRequired' : undefined);

export const checkEmail: FieldRule = (value) => {
  if (value.trim() === '') {
    return 'emailRequired';
  }
  return z.email().safeParse(value.trim()).success ? undefined : 'emailInvalid';
};

export const checkNewPassword: FieldRule = (value) => {
  if (value === '') {
    return 'passwordRequired';
  }
  return value.length < MIN_PASSWORD_LENGTH ? 'passwordTooShort' : undefined;
};

/** Signing in only needs a password; whether it is right is the server's call. */
export const checkPassword: FieldRule = (value) => (value === '' ? 'passwordRequired' : undefined);
