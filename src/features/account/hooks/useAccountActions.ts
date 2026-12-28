import { useMutation } from '@tanstack/react-query';

import { useAccountStore } from '@/store';

import { authClient } from '../services';

import type { SignInInput, SignUpInput } from '../services/AuthClient';

/** Offline requests fail with a message instead of waiting silently for a connection. */
const NETWORK_MODE = 'always';

export function useSignUp() {
  const setAccount = useAccountStore((state) => state.setAccount);
  return useMutation({
    mutationFn: (input: SignUpInput) => authClient.signUp(input),
    networkMode: NETWORK_MODE,
    onSuccess: setAccount,
  });
}

export function useSignIn() {
  const setAccount = useAccountStore((state) => state.setAccount);
  return useMutation({
    mutationFn: (input: SignInInput) => authClient.signIn(input),
    networkMode: NETWORK_MODE,
    onSuccess: setAccount,
  });
}

export function usePasswordReset() {
  return useMutation({
    mutationFn: (email: string) => authClient.requestPasswordReset(email),
    networkMode: NETWORK_MODE,
  });
}

/** Signs out on this device even when the server cannot be reached. */
export function useSignOut() {
  const setAccount = useAccountStore((state) => state.setAccount);
  return useMutation({
    mutationFn: () => authClient.signOut(),
    networkMode: NETWORK_MODE,
    onSettled: () => setAccount(null),
  });
}

export function useDeleteAccount() {
  const setAccount = useAccountStore((state) => state.setAccount);
  return useMutation({
    mutationFn: (accountId: string) => authClient.deleteAccount(accountId),
    networkMode: NETWORK_MODE,
    onSuccess: () => setAccount(null),
  });
}
