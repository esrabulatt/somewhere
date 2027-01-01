import { daysBetween } from '@/shared/utils';

export type TripCountdown =
  { phase: 'before'; days: number } | { phase: 'during'; day: number } | { phase: 'after' };

/** Where `today` falls for a trip of `length` days; dates as `2027-03-14`. */
export function tripCountdown(startDate: string, length: number, today: string): TripCountdown {
  const passed = daysBetween(startDate, today);
  if (passed < 0) {
    return { phase: 'before', days: -passed };
  }
  return passed < Math.max(length, 1) ? { phase: 'during', day: passed + 1 } : { phase: 'after' };
}
