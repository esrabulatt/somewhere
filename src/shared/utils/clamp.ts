/**
 * Restricts `value` to the inclusive range [min, max].
 * Throws if the range is inverted, since that always signals a caller bug.
 */
export function clamp(min: number, max: number, value: number): number {
  if (min > max) {
    throw new RangeError(`clamp: min (${min}) must not be greater than max (${max})`);
  }
  return Math.min(max, Math.max(min, value));
}
