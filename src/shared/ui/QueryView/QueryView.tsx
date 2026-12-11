import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { ErrorState } from '../ErrorState';

import type { ReactNode } from 'react';

/** The parts of a React Query result this view reads. */
export type QueryViewSource<T> = {
  data: T | undefined;
  isError: boolean;
  refetch: () => unknown;
};

export type QueryViewProps<T> = {
  query: QueryViewSource<T>;
  /** Shown while loading; should match the final layout to avoid jumps. */
  loading: ReactNode;
  /** Shown when the data is `null` (not found) or `isEmpty` says so. */
  empty: ReactNode;
  isEmpty?: (data: NonNullable<T>) => boolean;
  children: (data: NonNullable<T>) => ReactNode;
};

/**
 * The four states every data screen must handle: loading, error (with retry), empty and
 * success. Data already on screen stays visible if a background refetch fails.
 */
export function QueryView<T>({ query, loading, empty, isEmpty, children }: QueryViewProps<T>) {
  const { t } = useTranslation();
  const { data } = query;

  if (data === undefined) {
    if (query.isError) {
      return <ErrorState onRetry={() => void query.refetch()} />;
    }
    return (
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={t('common.states.loading')}
      >
        {loading}
      </View>
    );
  }
  if (data === null || isEmpty?.(data)) {
    return empty;
  }
  return children(data);
}
