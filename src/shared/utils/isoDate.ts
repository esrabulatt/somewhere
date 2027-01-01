const DAY_MS = 86_400_000;

/** The phone's own calendar day as `2027-03-14`. */
export function toIsoDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Whole days from one `2027-03-14` to another; clock changes make no difference. */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);
}

/** A calendar day in the reader's language. Read and written in UTC, so it never shifts. */
export function formatDate(
  isoDate: string,
  language: string,
  options: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(language, { ...options, timeZone: 'UTC' }).format(
    new Date(isoDate),
  );
}
