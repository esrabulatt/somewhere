import { useTranslation } from 'react-i18next';

import { toIsoDate } from '@/shared/utils';

import { tripCountdown } from '../engine';

/** "12 days to go" and the like, or null while the trip has no date. */
export function useCountdownText(startDate: string | null, length: number): string | null {
  const { t } = useTranslation();
  if (startDate === null) {
    return null;
  }
  const countdown = tripCountdown(startDate, length, toIsoDate(new Date()));
  switch (countdown.phase) {
    case 'before':
      return t('tripDate.before', { count: countdown.days });
    case 'during':
      return countdown.day === 1
        ? t('tripDate.first')
        : t('tripDate.during', { day: countdown.day });
    case 'after':
      return t('tripDate.after');
  }
}
