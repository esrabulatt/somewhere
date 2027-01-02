import { useTranslation } from 'react-i18next';

import { ListRow } from '@/shared/ui';

/** Invites those who cannot decide to let the app pick a city. */
export function SurpriseCard({ onPress }: { onPress: () => void }) {
  const { t } = useTranslation();
  return (
    <ListRow
      icon="dice-outline"
      title={t('surprise.open')}
      subtitle={t('surprise.teaser')}
      onPress={onPress}
      testID="home-surprise"
    />
  );
}
