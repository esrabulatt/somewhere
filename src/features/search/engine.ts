/** Letters that Unicode does not split into a base letter and an accent. */
const PLAIN_LETTERS: Record<string, string> = { ı: 'i', ø: 'o', đ: 'd', ł: 'l', ß: 'ss', æ: 'ae' };

/** What a city can be found by. */
export type Searchable = {
  /** Its names, in any language. */
  names: readonly string[];
  /** Where it is: region and country, in any language. */
  places: readonly string[];
};

/** Lowercase words without accents, so "istanbul", "İSTANBUL" and "Istanbul" are the same. */
export function foldText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[ıøđłßæ]/g, (letter) => PLAIN_LETTERS[letter] ?? letter)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const NO_MATCH = Infinity;

/** 0 is best: the name begins so, then a word in it does, then it is inside, then the place. */
function rank({ names, places }: Searchable, query: string): number {
  const foldedNames = names.map(foldText);
  if (foldedNames.some((name) => name.startsWith(query))) {
    return 0;
  }
  if (foldedNames.some((name) => name.includes(` ${query}`))) {
    return 1;
  }
  if (foldedNames.some((name) => name.includes(query))) {
    return 2;
  }
  // "porto portekiz": every word has to begin some word of the name or the place.
  const words = [...foldedNames, ...places.map(foldText)].flatMap((text) => text.split(' '));
  const isMatch = query.split(' ').every((part) => words.some((word) => word.startsWith(part)));
  return isMatch ? 3 : NO_MATCH;
}

/** The items that match, best first; ties keep their order. An empty query matches all. */
export function searchItems<T>(
  items: readonly T[],
  text: string,
  describe: (item: T) => Searchable,
): T[] {
  const query = foldText(text);
  if (query === '') {
    return [...items];
  }
  return items
    .map((item) => ({ item, rank: rank(describe(item), query) }))
    .filter((entry) => entry.rank !== NO_MATCH)
    .sort((a, b) => a.rank - b.rank)
    .map((entry) => entry.item);
}
