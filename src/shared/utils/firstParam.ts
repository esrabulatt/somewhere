/**
 * Route params arrive as `string | string[]` (a repeated query key gives an array).
 * Detail screens need one id: the first value, or '' when it is missing.
 */
export function firstParam(value: string | readonly string[] | undefined): string {
  if (typeof value === 'string') {
    return value;
  }
  return value?.[0] ?? '';
}
