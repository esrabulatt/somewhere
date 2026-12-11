import { useTranslation } from 'react-i18next';

import { EmptyState, Screen } from '@/shared/ui';

export default function Index() {
  const { t } = useTranslation();
  return (
    <Screen>
      <EmptyState icon="earth-outline" title={t('app.name')} message={t('app.tagline')} />
    </Screen>
  );
}
