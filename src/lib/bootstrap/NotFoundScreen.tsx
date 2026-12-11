import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { EmptyState, Screen } from '@/shared/ui';

/** Shown for any link that matches no screen. */
export function NotFoundScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <Screen>
      <EmptyState
        icon="help-circle-outline"
        title={t('notFound.title')}
        message={t('notFound.message')}
        actionLabel={t('notFound.action')}
        onActionPress={() => router.replace(ROUTES.discover)}
        testID="not-found"
      />
    </Screen>
  );
}
