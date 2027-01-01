const DAYS_IN_WEEK = 7;

export type Month = { year: number; /** 0 = January. */ month: number };

export function monthOf(isoDate: string): Month {
  return { year: Number(isoDate.slice(0, 4)), month: Number(isoDate.slice(5, 7)) - 1 };
}

export function addMonths({ year, month }: Month, count: number): Month {
  const date = new Date(Date.UTC(year, month + count));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() };
}

/** The month's days as `2027-03-14` in weeks from Monday; null where another month's day is. */
export function monthGrid({ year, month }: Month): (string | null)[][] {
  const length = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const lead = (new Date(Date.UTC(year, month)).getUTCDay() + DAYS_IN_WEEK - 1) % DAYS_IN_WEEK;
  return Array.from({ length: Math.ceil((lead + length) / DAYS_IN_WEEK) }, (_row, week) =>
    Array.from({ length: DAYS_IN_WEEK }, (_cell, weekday) => {
      const day = week * DAYS_IN_WEEK + weekday - lead + 1;
      return day < 1 || day > length
        ? null
        : new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);
    }),
  );
}
