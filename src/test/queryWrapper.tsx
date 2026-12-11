import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import type { ReactNode } from 'react';

type Wrapper = ({ children }: { children: ReactNode }) => ReactNode;

/** Fresh client per test: no retries, so error states show up immediately. */
export function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
}

/** `wrapper` for renderHook/render that provides a fresh React Query client. */
export function createQueryWrapper(client: QueryClient = createTestQueryClient()): Wrapper {
  return function QueryWrapper({ children }) {
    return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  };
}
