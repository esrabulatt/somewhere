/** The first item of a non-empty list; fails the test clearly when the list is empty. */
export function firstOf<T>(items: readonly T[]): T {
  const [item] = items;
  if (item === undefined) {
    throw new Error('Expected at least one item');
  }
  return item;
}
