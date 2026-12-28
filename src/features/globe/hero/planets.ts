import africa from '@assets/images/globe/planets/africa.png';
import all from '@assets/images/globe/planets/all.png';
import asia from '@assets/images/globe/planets/asia.png';
import domestic from '@assets/images/globe/planets/domestic.png';
import europe from '@assets/images/globe/planets/europe.png';
import northAmerica from '@assets/images/globe/planets/north-america.png';
import oceania from '@assets/images/globe/planets/oceania.png';
import southAmerica from '@assets/images/globe/planets/south-america.png';

import type { CONTINENTS } from '../engine';

/** The small planets of the region picker, each turned to the region it stands for. */
export const PLANETS = {
  all,
  domestic,
  europe,
  asia,
  africa,
  'north-america': northAmerica,
  'south-america': southAmerica,
  oceania,
} satisfies Record<(typeof CONTINENTS)[number] | 'all', unknown>;

export type PlanetName = keyof typeof PLANETS;
