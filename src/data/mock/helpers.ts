import type { Coordinates, TripCost } from '@/data/schemas';

/**
 * Generated blurhashes (4x3) for the palettes the mock photos fall into. They only tint the
 * placeholder while the real photo loads.
 */
export const BLURHASH = {
  sea: 'Ll87kGkDkCkD*0j]j[j]xHjujtju',
  turquoise: 'LkA|M}ozofoz?^kCoLkC$+jujtju',
  sunset: 'L,MN}$s.oes.}=oKbHoKS}bGa|bG',
  stone: 'LlLCtzs:ofs:~UoLj[oLo}fkbHfk',
  forest: 'LfBhoRofofof?]kBoMkB%Mj[j[j[',
  night: 'LC8fU7oNfRoN$:juWTjuA6a_axa_',
  valley: 'LpNIj2s:ofs:~VoLbHoLXSfka}fk',
  city: 'LnF$^rogofog_4kCj[kCt7j@fQj@',
  market: 'LyJ$f^oeoeoe}?oLj[oLtQfkbHfk',
  olive: 'LgGvH}oyofoy~ooej[oe%2j[j[j[',
} as const;

export type Palette = keyof typeof BLURHASH;

/**
 * A photo from Wikimedia Commons (credited in the README), 960 px wide. `path` is the file's
 * place there, e.g. `9/94/Name.jpg`.
 */
export function wikimediaImageUrl(path: string): string {
  const file = path.slice(path.lastIndexOf('/') + 1);
  return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/960px-${file}`;
}

/**
 * A photo from Unsplash (free licence, credited in the README), cropped to a card-friendly
 * size. `photoId` is the `photo-…` part of the image address.
 */
export function unsplashImageUrl(photoId: string): string {
  return `https://images.unsplash.com/${photoId}?w=900&q=75&auto=format&fit=crop`;
}

export function at(latitude: number, longitude: number): Coordinates {
  return { latitude, longitude };
}

/**
 * Illustrative whole-trip prices (TRY, per person) so budget search can be tried before the
 * backend exists. They are rough placeholders, not researched prices; the API replaces them.
 */
export function mockTripCost(travelPerPerson: number, dailyPerPerson: number): TripCost {
  return { currency: 'TRY', travelPerPerson, dailyPerPerson };
}
