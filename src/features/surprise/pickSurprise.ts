/**
 * Picks one at random among those not shown yet; once all were shown, any but the last one
 * can come again. `random` returns 0 ≤ n < 1.
 */
export function pickSurprise<T extends { id: string }>(
  options: readonly T[],
  shownIds: readonly string[],
  random: () => number = Math.random,
): T | undefined {
  const fresh = options.filter(({ id }) => !shownIds.includes(id));
  const others = options.filter(({ id }) => id !== shownIds.at(-1));
  const pool = fresh.length > 0 ? fresh : others.length > 0 ? others : options;
  return pool[Math.floor(random() * pool.length)];
}
