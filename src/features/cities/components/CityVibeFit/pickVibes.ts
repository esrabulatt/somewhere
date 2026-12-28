import type { City, Experience, Vibe } from '@/data';

const MAX_VIBES = 6;
/** The vibes a view of the city can stand for; a skyline says nothing about food or bars. */
const SCENIC_VIBES: readonly string[] = ['romantic', 'photography', 'culture', 'city-discovery'];

/**
 * The city's strongest vibe first, then the user's picks (in priority order), then its other
 * strong ones. Vibes the city does not offer at all are left out; "Things to know" already
 * flags a missed pick.
 */
export function orderVibes(vibes: readonly Vibe[], city: City, picked: readonly string[]): Vibe[] {
  const score = (vibe: Vibe) => city.vibeScores[vibe.id] ?? 0;
  const rank = (vibe: Vibe) => {
    const index = picked.indexOf(vibe.id);
    return index === -1 ? picked.length : index;
  };
  const offered = vibes
    .filter((vibe) => score(vibe) > 0)
    .sort((a, b) => score(b) - score(a) || rank(a) - rank(b));
  const [best, ...others] = offered;
  if (best === undefined) {
    return [];
  }
  others.sort((a, b) => rank(a) - rank(b) || score(b) - score(a));
  return [best, ...others].slice(0, MAX_VIBES);
}

export type VibePicture = {
  imageUrl: string;
  blurhash?: string | undefined;
  /** What the photo shows, when it is something to do in the city. */
  experience?: Experience;
};

/**
 * A picture for each vibe, from the city itself where possible: something to do there that
 * shows the vibe, then the city's cover for the strongest scenic vibe left without one, and
 * the vibe's own picture for the rest. No photo of the city comes up twice.
 */
export function pictureVibes(
  vibes: readonly Vibe[],
  city: City,
  experiences: readonly Experience[],
): Map<string, VibePicture> {
  const pictures = new Map<string, VibePicture>();
  const used = new Set<string>();
  for (const vibe of vibes) {
    // The nearer the vibe is to the top of the experience's list, the better it shows it.
    const experience = experiences
      .filter((item) => !used.has(item.id) && item.vibeIds.includes(vibe.id))
      .sort((a, b) => a.vibeIds.indexOf(vibe.id) - b.vibeIds.indexOf(vibe.id))[0];
    if (experience !== undefined) {
      const { imageUrl, blurhash } = experience;
      pictures.set(vibe.id, { imageUrl, blurhash, experience });
      used.add(experience.id);
    }
  }
  const left = vibes.filter((vibe) => !pictures.has(vibe.id));
  const scenic = left
    .filter((vibe) => SCENIC_VIBES.includes(vibe.id))
    .sort((a, b) => (city.vibeScores[b.id] ?? 0) - (city.vibeScores[a.id] ?? 0))[0];
  for (const vibe of left) {
    const { imageUrl, blurhash } =
      vibe === scenic ? { imageUrl: city.coverImageUrl, blurhash: city.blurhash } : vibe;
    pictures.set(vibe.id, { imageUrl, blurhash });
  }
  return pictures;
}
