import { useMutation } from '@tanstack/react-query';

import { authClient } from '../services';

import type { PasswordResetInput, SignInInput, SignUpInput } from '../services/AuthClient';

/** Offline requests fail with a message instead of waiting silently for a connection. */
const NETWORK_MODE = 'always';

export function useSignUp() {
  return useMutation({
    mutationFn: (input: SignUpInput) => authClient.signUp(input),
    networkMode: NETWORK_MODE,
  });
}

export function useSignIn() {
  return useMutation({
    mutationFn: (input: SignInInput) => authClient.signIn(input),
    networkMode: NETWORK_MODE,
  });
}

export function usePasswordReset() {
  return useMutation({
    mutationFn: (input: PasswordResetInput) => authClient.requestPasswordReset(input),
    networkMode: NETWORK_MODE,
  });
}

export function useSignOut() {
  return useMutation({ mutationFn: () => authClient.signOut(), networkMode: NETWORK_MODE });
}

export function useDeleteAccount() {
  return useMutation({ mutationFn: () => authClient.deleteAccount(), networkMode: NETWORK_MODE });
}
