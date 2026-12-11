import { useCallback } from 'react';

import { useTranslation } from 'react-i18next';

const MINUTES_PER_HOUR = 60;

/** Formats a length in minutes for the active language, e.g. "2 sa 30 dk" / "2 h 30 min". */
export function useFormatDuration(): (totalMinutes: number) => string {
  const { t } = useTranslation();
  return useCallback(
    (totalMinutes: number) => {
      const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
      const minutes = totalMinutes % MINUTES_PER_HOUR;
      if (hours === 0) {
        return t('common.duration.minutes', { minutes });
      }
      if (minutes === 0) {
        return t('common.duration.hours', { hours });
      }
      return t('common.duration.hoursMinutes', { hours, minutes });
    },
    [t],
  );
}
