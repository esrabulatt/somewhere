import { QueryClient } from '@tanstack/react-query';

const MINUTE = 60_000;

export const QUERY_DEFAULTS = {
  staleTime: 5 * MINUTE,
  gcTime: 30 * MINUTE,
  retry: 2,
} as const;

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: QUERY_DEFAULTS.staleTime,
        gcTime: QUERY_DEFAULTS.gcTime,
        retry: QUERY_DEFAULTS.retry,
        refetchOnWindowFocus: false,
        // Without a connection the repository answers from the phone, so queries never wait for one.
        networkMode: 'always',
      },
    },
  });
}

export const queryClient = createQueryClient();
