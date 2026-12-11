import { useTranslation } from 'react-i18next';

import { ErrorState, Screen } from '@/shared/ui';

import type { ErrorBoundaryProps } from 'expo-router';

/**
 * Exported from app/_layout.tsx as Expo Router's ErrorBoundary. It renders outside the
 * providers, so it relies on the theme context default and the global i18next instance.
 */
export function RootErrorBoundary({ retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();
  return (
    <Screen>
      <ErrorState
        icon="alert-circle-outline"
        title={t('errors.boundary.title')}
        message={t('errors.boundary.message')}
        onRetry={() => {
          void retry();
        }}
      />
    </Screen>
  );
}
