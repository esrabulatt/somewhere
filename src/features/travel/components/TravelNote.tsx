import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';

/** Says once per screen that the times are estimates. */
export function TravelNote() {
  const { t } = useTranslation();
  return (
    <Text variant="caption" color="muted">
      {t('travelTimes.note')}
    </Text>
  );
}
