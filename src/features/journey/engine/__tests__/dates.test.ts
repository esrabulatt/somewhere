import { daysBetween, formatDate, toIsoDate } from '@/shared/utils';

import { addMonths, monthGrid, monthOf, tripCountdown } from '..';

describe('tripCountdown', () => {
  it.each([
    ['2027-03-02', { phase: 'before', days: 12 }],
    ['2027-03-14', { phase: 'during', day: 1 }],
    ['2027-03-16', { phase: 'during', day: 3 }],
    ['2027-03-17', { phase: 'after' }],
  ])('on %s', (today, expected) => {
    expect(tripCountdown('2027-03-14', 3, today)).toEqual(expected);
  });
});

describe('monthGrid', () => {
  it('starts weeks on Monday and keeps every day once', () => {
    const weeks = monthGrid({ year: 2027, month: 0 });
    expect(weeks[0]).toEqual([null, null, null, null, '2027-01-01', '2027-01-02', '2027-01-03']);
    expect(weeks.flat().filter(Boolean)).toHaveLength(31);
    expect(monthGrid({ year: 2028, month: 1 }).flat()).toContain('2028-02-29');
  });

  it('moves across the year', () => {
    expect(addMonths(monthOf('2026-12-31'), 1)).toEqual({ year: 2027, month: 0 });
    expect(addMonths({ year: 2027, month: 0 }, -1)).toEqual({ year: 2026, month: 11 });
  });
});

describe('calendar days', () => {
  it('follow the phone and never shift', () => {
    expect(toIsoDate(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05');
    expect(daysBetween('2027-03-27', '2027-03-29')).toBe(2);
    expect(formatDate('2027-03-14', 'tr', { day: 'numeric', month: 'long' })).toBe('14 Mart');
  });
});
