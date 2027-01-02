import { createQueryClient, QUERY_DEFAULTS } from '@/lib/queryClient';

describe('createQueryClient', () => {
  it('applies the shared query defaults', () => {
    const client = createQueryClient();
    const defaults = client.getDefaultOptions().queries;
    expect(defaults?.staleTime).toBe(QUERY_DEFAULTS.staleTime);
    expect(defaults?.gcTime).toBe(QUERY_DEFAULTS.gcTime);
    expect(defaults?.retry).toBe(QUERY_DEFAULTS.retry);
    expect(defaults?.refetchOnWindowFocus).toBe(false);
    expect(defaults?.networkMode).toBe('always');
  });

  it('creates independent clients', () => {
    expect(createQueryClient()).not.toBe(createQueryClient());
  });
});
